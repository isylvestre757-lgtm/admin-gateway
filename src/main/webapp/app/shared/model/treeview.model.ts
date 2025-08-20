export interface ITreeview {
    nodeId?: number;
    nodeText?: string;
    nodeChild?: Object[];
}

export class Treeview implements ITreeview {
    constructor(public nodeId?: number, public nodeText?: string, public nodeChild?: Object[]) {}
}
