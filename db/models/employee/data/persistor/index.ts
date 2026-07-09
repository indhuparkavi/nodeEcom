import { Transaction } from "sequelize";
import { Employee } from "../../entity";
import EmployeeModel from "..";


export class EmployeePersistor {
    async get(): Promise<Employee[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await EmployeeModel.findAll();
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }
    async getById(id: string): Promise<Employee> {
        return new Promise(async (res, rej) => {
            try {
                const employee = await EmployeeModel.findOne({
                    where: { id: id }
                });
                if (employee)
                    res(employee);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(employeeInfo: Employee): Promise<Employee> {
        return new Promise(async (res, rej) => {
            try {
                const employee = await EmployeeModel.create({
                    ...employeeInfo,
                    createdAt: new Date()
                } as any);
                if (employee)
                    res(employee as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, employee: Employee, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const employeeInfo = await EmployeeModel.update(employee, {
                    where: { id: id },
                    transaction: transaction
                });
                if (employeeInfo[0] > 0)
                    res(id);
            } catch (err) {
                rej(err)
            }
        })
    }

}