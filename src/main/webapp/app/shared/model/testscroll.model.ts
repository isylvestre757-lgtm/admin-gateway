export interface ITestscroll {
    id?: number;
    code?: string;
}

export class Testscroll implements ITestscroll {
    constructor(public id?: number, public code?: string) {}
}
