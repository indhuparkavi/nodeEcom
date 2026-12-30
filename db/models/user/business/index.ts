import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { ProfileManagement } from "../../profile/business";
import { ProfilePersistor } from "../../profile/data/persistor";
import { UserPersistor } from "../data/persistor";
import { User } from "../entity";
import { Address } from "../../address/entity";
import { AddressManagement } from "../../address/business";
import { AddressPersistor } from "../../address/data/persistor";
import { UserAddressManagement } from "../../userAddress/business";
import { UserAddressPersistor } from "../../userAddress/data/persistor";
import bcrypt from "bcrypt";
import { sequelize } from "../../../connection";
import { Transaction } from "sequelize";
import { AuthManagement } from "../../auth/business";
import { Profile } from "../../profile/entity";
import { Role as RoleEntity } from "../../role/entity";
import { Role } from "../../../../permissions";


export const saltRound = 10

type UserAddressInput = Partial<Address> & {
    id?: string;
    isDefault?: boolean;
};

type DashboardUserPayload = {
    email?: string;
    contact?: string;
    role?: { id?: string };
    profile?: Partial<Profile>;
    addresses?: UserAddressInput[];
};

export class UserManagement {
    async users(requestedBy: User, roleId?: string, role?: string): Promise<User[]> {
        if (!this.hasAccess(requestedBy.role)) {
            throw new ApiError("Forbidden", StatusCodes.FORBIDDEN);
        }
        return new UserPersistor().get(roleId, role);
    }

    async user(id: string): Promise<User> {
        return new Promise(async (res, rej) => {
            try {
                const user = await new UserPersistor().getById(id);
                if (!user) {
                    return rej(new ApiError('User not found', StatusCodes.NOT_FOUND))
                }
                const userAddresses = await new UserAddressManagement().getByUserId(id);
                user.addresses = userAddresses.flatMap((userAddress) =>
                    userAddress.address
                        ? [{
                            id: userAddress.address.id,
                            addressType: userAddress.address.addressType,
                            street: userAddress.address.street,
                            city: userAddress.address.city,
                            state: userAddress.address.state,
                            country: userAddress.address.country,
                            zip: userAddress.address.zip,
                            isDefault: userAddress.isDefault,
                        }]
                        : [],
                );
                return res(user);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createUser(payload: DashboardUserPayload): Promise<User> {
        const err = this.validatorUserBody(payload);
        if (err.length) {
            throw new ApiError(`Bad Request, missing attributes are ${err.join(",")}`, StatusCodes.BAD_REQUEST);
        }
        const roleId = payload.role?.id;
        const email = payload.email;
        const contact = payload.contact;
        if (!roleId || !email || !contact) {
            throw new ApiError("Role ID, email, and contact are required.", StatusCodes.BAD_REQUEST);
        }
        this.validateAddresses(payload.addresses);

        const transaction = await sequelize.transaction();
        let transactionCommitted = false;
        try {
            const profileInfo = await new ProfileManagement().createProfile({
                ...payload.profile,
                contact,
                email,
            }, transaction);
            if (!profileInfo.id) {
                throw new ApiError("Could not create user profile.", StatusCodes.INTERNAL_SERVER_ERROR);
            }
            const password = await bcrypt.hash(Math.random().toString(), saltRound);
            const userInfo = await new UserPersistor().create({
                role: { id: roleId },
                profile: { id: profileInfo.id },
            }, transaction);

            if (!userInfo.id) {
                throw new ApiError("Could not create user.", StatusCodes.INTERNAL_SERVER_ERROR);
            }

            await new AuthManagement().create({
                userId: userInfo.id,
                contact,
                email,
                password,
            }, transaction);
            await this.createAddresses(userInfo.id, payload.addresses ?? [], transaction);
            await transaction.commit();
            transactionCommitted = true;

            return this.user(userInfo.id);
        } catch (error) {
            if (!transactionCommitted) await transaction.rollback();
            throw error;
        }
    }

    async create(payload: User, transaction?: Transaction): Promise<User> {
        return new Promise(async (res, rej) => {
            try {
                const transform = {
                    ...payload,
                    profileId: payload.profile?.id
                }
                const userInfo = await new UserPersistor().create(transform, transaction)
                return res(userInfo)
            } catch (err) {
                rej(err)
            }
        })
    }


    async deleteUser(id: string): Promise<number> {
        return new Promise(async (res, rej) => {
            try {
                await new UserPersistor().delete(id);
            } catch (err) {
                rej(err)
            }
        })
    }

    async updateUser(id: string, payload: DashboardUserPayload): Promise<User> {
        if (!id) {
            throw new ApiError("A user ID is required.", StatusCodes.BAD_REQUEST);
        }
        if (payload.role && !payload.role.id) {
            throw new ApiError("Role ID is required.", StatusCodes.BAD_REQUEST);
        }
        this.validateAddresses(payload.addresses);

        const transaction = await sequelize.transaction();
        let transactionCommitted = false;
        try {
            const existing = await new UserPersistor().getById(id);
            if (!existing) {
                throw new ApiError("User not found.", StatusCodes.NOT_FOUND);
            }
            const existingUserAddresses = await new UserAddressManagement().getByUserId(id);
            existing.addresses = existingUserAddresses.flatMap((userAddress) =>
                userAddress.address ? [userAddress.address] : [],
            );

            if (payload.profile) {
                const profile = {
                    ...payload.profile,
                    contact: payload.contact ?? payload.profile.contact,
                    email: payload.email ?? payload.profile.email,
                };
                if (existing.profile?.id) {
                    if (profile.contact || profile.email) {
                        await new AuthManagement().updateContactEmail({
                            userId: id,
                            contact: profile.contact,
                            email: profile.email,
                        }, id, transaction);
                    }
                    const updatedProfile = await new ProfilePersistor().update(existing.profile.id, profile, transaction);
                    if (!updatedProfile) {
                        throw new ApiError("User profile not found.", StatusCodes.NOT_FOUND);
                    }
                } else {
                    const newProfile = await new ProfileManagement().createProfile(profile, transaction);
                    await new UserPersistor().update(id, {
                        role: existing.role,
                        profile: newProfile,
                    }, transaction);
                }
            }

            if (payload.role) {
                const roleId = payload.role.id;
                if (!roleId) {
                    throw new ApiError("Role ID is required.", StatusCodes.BAD_REQUEST);
                }
                await new UserPersistor().update(id, {
                    role: { id: roleId },
                }, transaction);
            }
            if (payload.addresses) {
                await this.replaceAddresses(id, existing.addresses ?? [], payload.addresses, transaction);
            }

            await transaction.commit();
            transactionCommitted = true;
            const updatedUser = await new UserPersistor().getById(id);
            if (!updatedUser) {
                throw new ApiError("Updated user could not be loaded.", StatusCodes.INTERNAL_SERVER_ERROR);
            }
            return updatedUser;
        } catch (error) {
            if (!transactionCommitted) await transaction.rollback();
            throw error;
        }
    }

    private validateAddresses(addresses?: UserAddressInput[]): void {
        if (addresses === undefined) return;
        if (!Array.isArray(addresses)) {
            throw new ApiError("Addresses must be an array.", StatusCodes.BAD_REQUEST);
        }
        const validator = new AddressManagement();
        for (const address of addresses) {
            const missing = validator.validatorAddressBody(address);
            if (missing.length) {
                throw new ApiError(`Bad Request, missing address attributes are ${missing.join(",")}`, StatusCodes.BAD_REQUEST);
            }
            this.requiredAddress(address);
        }
        if (addresses.filter((address) => address.isDefault).length > 1) {
            throw new ApiError("Only one address can be the default.", StatusCodes.BAD_REQUEST);
        }
        const ids = addresses.flatMap((address) => address.id ? [address.id] : []);
        if (new Set(ids).size !== ids.length) {
            throw new ApiError("An address cannot be included more than once.", StatusCodes.BAD_REQUEST);
        }
    }

    private async createAddresses(userId: string, addresses: UserAddressInput[], transaction: Transaction): Promise<void> {
        const defaultIndex = addresses.findIndex((address) => address.isDefault);
        for (const [index, input] of addresses.entries()) {
            const address = this.requiredAddress(input);
            const savedAddress = await new AddressManagement().createAddress(address, transaction);
            if (!savedAddress.id) {
                throw new ApiError("Could not create address.", StatusCodes.INTERNAL_SERVER_ERROR);
            }
            await new UserAddressManagement().create(userId, savedAddress.id, {
                isDefault: defaultIndex < 0 ? index === 0 : index === defaultIndex,
            }, transaction);
        }
    }

    private async replaceAddresses(
        userId: string,
        existing: Address[],
        requested: UserAddressInput[],
        transaction: Transaction,
    ): Promise<void> {
        const existingById = new Map(existing.flatMap((address) => address.id ? [[address.id, address] as const] : []));
        for (const input of requested) {
            if (input.id && !existingById.has(input.id)) {
                throw new ApiError(`Address ${input.id} does not belong to this user.`, StatusCodes.BAD_REQUEST);
            }
        }

        const addressPersistor = new AddressPersistor();
        const userAddressPersistor = new UserAddressPersistor();
        const userAddressManagement = new UserAddressManagement();
        const retainedIds = new Set(requested.flatMap((address) => address.id ? [address.id] : []));

        for (const oldAddress of existing) {
            if (!oldAddress.id || retainedIds.has(oldAddress.id)) continue;
            await userAddressManagement.delete(userId, oldAddress.id, transaction);
            if (await userAddressPersistor.countByAddressId(oldAddress.id, transaction) === 0) {
                await addressPersistor.delete(oldAddress.id, transaction);
            }
        }

        const savedIds: string[] = [];
        for (const input of requested) {
            const address = this.requiredAddress(input);
            if (input.id) {
                await addressPersistor.update(input.id, address, transaction);
                savedIds.push(input.id);
            } else {
                const savedAddress = await new AddressManagement().createAddress(address, transaction);
                if (!savedAddress.id) {
                    throw new ApiError("Could not create address.", StatusCodes.INTERNAL_SERVER_ERROR);
                }
                await userAddressManagement.create(userId, savedAddress.id, { isDefault: false }, transaction);
                savedIds.push(savedAddress.id);
            }
        }

        const selectedDefault = requested.findIndex((address) => address.isDefault);
        const defaultId = selectedDefault >= 0 ? savedIds[selectedDefault] : savedIds[0];
        if (defaultId) {
            const defaultUpdated = await userAddressPersistor.updateDefaultAddress(userId, defaultId, transaction);
            if (!defaultUpdated) {
                throw new ApiError("Could not set the default address.", StatusCodes.INTERNAL_SERVER_ERROR);
            }
        }
    }

    private requiredAddress(input: UserAddressInput): Address {
        const addressType = input.addressType;
        if (addressType !== "HOME" && addressType !== "WORK" && addressType !== "OTHER") {
            throw new ApiError("Choose a valid address type.", StatusCodes.BAD_REQUEST);
        }
        return {
            addressType,
            street: input.street!,
            city: input.city!,
            state: input.state!,
            country: input.country!,
            zip: input.zip!,
        };
    }

    validatorUserBody(data: DashboardUserPayload) {
        const missingAttributes: string[] = [];
        if (!data.role?.id) {
            missingAttributes.push("Role ID")
        }
        if (!data.contact) {
            missingAttributes.push("Contact")
        }
        if (!data.email) {
            missingAttributes.push("Email")
        }
        return missingAttributes
    }

    hasAccess(role: RoleEntity) {
        return role?.name == Role.admin
    }

    isUserPermitted(user: User, loginUser: User) {
        if (this.hasAccess(loginUser.role)) {
            return true
        }

        return user.id == loginUser.id
    }
}
