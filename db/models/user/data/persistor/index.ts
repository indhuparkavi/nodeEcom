import UserModel from "../user";
import { User } from "../../entity";
import { Op, Transaction } from "sequelize";
import Role from "../../../role/data/role";
import ProfileModel from "../../../profile/data";


export class UserPersistor {

    async get(roleId?: string, role?: string): Promise<User[]> {
        const users = await UserModel.findAll({
            where: roleId ? { roleId } : undefined,
            include: [
                {
                    model: Role,
                    as: "role",
                    attributes: ["id", "name"],
                    required: Boolean(role),
                    ...(role ? { where: { name: { [Op.iLike]: role } } } : {}),
                },
                {
                    model: ProfileModel,
                    as: "profile",
                    required: false,
                },
            ],
        });

        return users.map((user) => ({
            id: user.id,
            active: user.active,
            createdAt: user.createdAt,
            role: {
                id: user.role.id,
                name: user.role.name,
            },
            ...(user.profile ? { profile: user.profile } : {}),
        }));
    }

    async getById(id: string): Promise<User | null> {
        const user = await UserModel.findOne({
            where: { id },
            include: [
                {
                    model: Role,
                    as: "role",
                    attributes: ["id", "name"],
                },
                {
                    model: ProfileModel,
                    as: "profile",
                    required: false,
                },
            ],
        });
        if (!user) return null;

        return {
            id: user.id,
            active: user.active,
            createdAt: user.createdAt,
            role: {
                id: user.role.id,
                name: user.role.name,
            },
            ...(user.profile ? { profile: user.profile } : {}),
        };
    }

    async create(data: User, transaction?: Transaction): Promise<User> {
        return new Promise(async (res, rej) => {
            try {
                const user = await UserModel.create({
                    ...data,
                    createdAt: new Date(),
                    roleId: data?.role?.id,
                    profileId: data?.profile?.id,
                    active: true,
                }, transaction ? { transaction } : {});
                if (user)
                    res(user);
            } catch (err) {
                rej(err)
            }
        })
    }
    async update(id: string, data: User, transaction?: Transaction): Promise<User> {
        return new Promise(async (res, rej) => {
            try {
                const payload = {
                    ...(data.role?.id ? { roleId: data.role.id } : {}),
                    ...(data.profile?.id ? { profileId: data.profile.id } : {}),
                }
                const user = await UserModel.update(payload, {
                    where: { id: id },
                    transaction,
                });
                if (user)
                    res(data);
            } catch (err) {
                rej(err)
            }
        })
    }

    async delete(id: string): Promise<void> {
        return new Promise(async (res, rej) => {
            try {
                const user = await UserModel.update({ active: false }, {
                    where: { id: id }
                });
            } catch (err) {
                rej(err)
            }
        })
    }

}