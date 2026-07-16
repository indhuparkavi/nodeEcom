
export class UnitLocation {
    id?: string;
    name: string;
    unitId: string;
    createdAt?: Date;
    updatedAt?: Date;
    status: "Active" | "InActive" | "Maintence" | "Full" | "Reserved";

    constructor(name: string, unitId: string, status: "Active" | "InActive" | "Maintence" | "Full" | "Reserved", id?: string) {
        this.id = id;
        this.name = name;
        this.unitId = unitId;
        this.status = status;
    }
}
