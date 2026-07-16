import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { EmployeePersistor } from "../data/persistor";
import { Employee } from "../entity";
import { Transaction } from "sequelize";
import { sequelize } from "../../../connection";


export class EmployeeManagement {

    async employeeById(id: string): Promise<Employee> {
        return new Promise(async (res, rej) => {
            try {
                const employee = new EmployeePersistor().getById(id);
                if (!employee) {
                    return rej(new ApiError("Employee not found", StatusCodes.NOT_FOUND))
                }
                res(employee);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createEmployee(employee: Employee): Promise<Employee> {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorEmployeeBody(employee);
                if (err?.length) {
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const employeeInfo = await new EmployeePersistor().create(employee)
                res(employeeInfo);
            } catch (err) {
                rej(err)
            }
        })
    }

    async updateEmployee(id: string, employee: Employee, userId: string): Promise<string> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const employeeInfo = await new EmployeePersistor().update(id, employee, transaction);
                await transaction.commit();
                res(employeeInfo);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    validatorEmployeeBody(employee: Employee) {
        const missingAttributes = []
        if (!employee.contact) {
            missingAttributes.push("contact")
        }
        if (employee.name) {
            missingAttributes.push("name")
        }
        if (employee.role?.id) {
            missingAttributes.push("roleId")
        }
        return missingAttributes
    }
}

