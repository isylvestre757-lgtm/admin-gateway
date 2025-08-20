export interface IApplication {
    id?: any;
    libelle?: string;
    descriuption?: string;
}

export class Application implements IApplication {
    constructor(public id?: any, public libelle?: string, public descriuption?: string) {
        this.id = id ? id : null;
        this.libelle = libelle ? libelle : null;
        this.descriuption = descriuption ? descriuption : null;
    }
}
