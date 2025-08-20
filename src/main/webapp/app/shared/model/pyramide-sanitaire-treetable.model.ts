export interface IPyramideSanitaireTreeTable {
    id?: string;
    text?: string;
    code?: string;
    tutelle?: string;
}

export class PyramideSanitaireTreeTable implements IPyramideSanitaireTreeTable {
    constructor(public id?: string, public text?: string, public code?: string, public tutelle?: string) {}
}
