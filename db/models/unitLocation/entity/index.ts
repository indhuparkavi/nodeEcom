
export class UnitLocation {
    id?: string;
    name: string;
    unitId: string;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(name: string, unitId: string, id?: string) {
        this.id = id;
        this.name = name;
        this.unitId = unitId;
    }
}
