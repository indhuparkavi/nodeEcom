import UserModel from "../user";
import { User } from "../../entity";
import { Transaction } from "sequelize";
import Role from "../../../role/data/role";
import ProfileModel from "../../../profile/data";


export class UserPersistor {

    async get(): Promise<User[]> {
        const users = await UserModel.findAll({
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
        return new Promise(async (res, rej) => {
            console.log(id, "id")
            try {
                const user = await UserModel.findOne({
                    where: { id },
                    include: [
                        {
                            model: Role,
                            as: 'role',
                            attributes: ['id', 'name']
                        },
                        {
                            model: ProfileModel,
                            as: 'profile',
                            required: false,
                        },

                    ]
                });
                if (user) {
                    res({
                        id: user.id,
                        role: {
                            id: user.role.id,
                            name: user.role.name,
                        },
                        ...(user.profile ? { profile: user.profile } : {}),
                    });
                } else res(null)

            } catch (err) {
                rej(err)
            }
        })
    }

    async create(data: User, transaction?: Transaction): Promise<User> {
        return new Promise(async (res, rej) => {
            try {
                const user = await UserModel.create({
                    ...data,
                    createdAt: new Date(),
                    roleId: data?.role?.id,
                    active: true,
                }, transaction ? { transaction } : {});
                if (user)
                    res(user);
            } catch (err) {
                rej(err)
            }
        })
    }
    async update(id: string, data: User): Promise<User> {
        return new Promise(async (res, rej) => {
            try {
                const payload = {
                    ...data,
                    roleId: data?.role?.id,
                }
                const user = await UserModel.update(payload, {
                    where: { id: id }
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