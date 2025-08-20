export interface IParametrage {
    id?: number;
    key?: string;
    value?: string;
}

export class Parametrage implements IParametrage {
    constructor(public id?: number, public key?: string, public value?: string) {}
}
