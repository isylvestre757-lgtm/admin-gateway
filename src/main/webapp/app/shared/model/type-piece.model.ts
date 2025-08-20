export interface ITypePiece {
    id?: number;
    code?: string;
    libelle?: string;
}

export class TypePiece implements ITypePiece {
    constructor(public id?: number, public code?: string, public libelle?: string) {}
}
