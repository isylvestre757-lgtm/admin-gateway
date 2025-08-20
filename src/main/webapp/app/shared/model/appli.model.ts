export interface IAppli {
    id?: number;
    name?: string;
    description?: string;
}

export class Appli implements IAppli {
    constructor(public id?: number, public name?: string, public description?: string) {}
}
