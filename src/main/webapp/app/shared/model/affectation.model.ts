export interface IAffectation {
    id?: number;
    codeStructure?: string;
    codeRole?: string;
    userId?: number;
}

export class Affectation implements IAffectation {
    constructor(public id?: number, public codeStructure?: string, public codeRole?: string, public userId?: number) {}
}
