import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService, JhiEventManager, JhiParseLinks } from 'ng-jhipster';
import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';
import { UnitePrestationService } from './unite-prestation.service';
import { ITypeService } from 'app/shared/model/type-service.model';
import { TypeServiceService } from 'app/entities/type-service';
import { IPrestation } from 'app/shared/model/prestation.model';
import { ITEMS_PER_PAGE } from 'app/shared';
import { PrestationService } from '../prestation';
import { IMedicament } from 'app/shared/model/medicament.model';
import { MedicamentService } from '../medicament/medicament.service';
import { UniteprestationPrestationService } from '../uniteprestation-prestation';
import { IUnitePrestationsMedicaments } from 'app/shared/model/unite-prestations-medicaments.model';

@Component({
    selector: 'jhi-unite-prestation-update',
    templateUrl: './unite-prestation-update.component.html',
    styleUrls: ['./unite-prestation.scss']
})
export class UnitePrestationUpdateComponent implements OnInit {
    unitePrestation: IUnitePrestation;
    isSaving: boolean;

    typeservices: ITypeService[];

    prestations: any[];

    prestationsChoisies: any[];

    medicaments: any[];

    medicamentsChoisis: any[];
    prestationsChoisiesAvantPagination: any[];
    prestationsDejaChoisies: any[];
    medicamentsDejaChoisis: any[];

    routeData: any;
    eventSubscriber: Subscription;
    links: any;
    linksMed: any;
    totalItems: any;
    totalItemsMed: any;
    itemsPerPage: any;
    itemsPerPageMed: any;
    page: any;
    pageMed: any;
    pageSize: number;
    pageSizeMed: number;
    predicate: any;
    predicateMed: any;
    previousPage: any;
    previousPageMed: any;
    reverse: any;
    reverseMed: any;

    allItemsSelected = false;
    nbre = '';

    motCle: string;
    constructor(
        //protected uniteprestationMedicamentService: uniteprestationMedicamentService,
        protected uniteprestationPrestationService: UniteprestationPrestationService,
        protected medicamentService: MedicamentService,
        protected prestationService: PrestationService,
        protected jhiAlertService: JhiAlertService,
        protected unitePrestationService: UnitePrestationService,
        protected typeServiceService: TypeServiceService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager,
        protected parseLinks: JhiParseLinks
    ) {
        this.prestations = [];
        this.medicaments = [];
        this.page = 0;
        this.pageMed = 0;
        this.links = {
            last: 0
        };
        this.linksMed = {
            last: 0
        };
        this.itemsPerPage = ITEMS_PER_PAGE;
        this.itemsPerPageMed = ITEMS_PER_PAGE;
        this.routeData = this.activatedRoute.data.subscribe(data => {
            if (data.pagingParams !== undefined && data.pagingParams !== null) {
                this.page = data.pagingParams.page;
                this.pageMed = data.pagingParams.page;
                this.previousPage = data.pagingParams.page;
                this.previousPageMed = data.pagingParams.page;
                this.reverse = data.pagingParams.ascending;
                this.reverseMed = data.pagingParams.ascending;
                this.predicate = data.pagingParams.predicate;
                this.predicateMed = data.pagingParams.predicate;
            } else {
                this.page = 0;
                this.pageMed = 0;
                this.previousPage = 0;
                this.previousPageMed = 0;
                this.reverse = true;
                this.reverseMed = true;
                this.predicate = 'id';
                this.predicateMed = 'id';
            }
        });
    }

    ngOnInit() {
        this.motCle = '';
        this.prestations = new Array();
        this.prestationsChoisies = new Array();
        //this.medicaments = new Array();
        //this.medicamentsChoisis = new Array();
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ unitePrestation }) => {
            this.unitePrestation = unitePrestation;
            if (this.unitePrestation.id !== undefined) {
                // http://localhost:8081/api/medicaments?page=0&size=20&sort=id,asc
                this.page = 0;
                this.pageMed = 0;
                this.previousPage = 0;
                this.previousPageMed = 0;
                this.reverse = true;
                this.reverseMed = true;
                this.predicate = 'id';
                this.predicateMed = 'id';
                this.pageSize = 10;
                this.pageSizeMed = 10;
                this.prestations = [];
                this.loadAllPrestations();
                //this.choix(this.unitePrestation.typeService);
            }
        });
        this.prestations = [];
        this.loadAllPrestations();
        /* this.typeServiceService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypeService[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypeService[]>) => response.body)
            )
            .subscribe(
                (res: ITypeService[]) => (this.typeservices = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );*/
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.unitePrestation.id !== undefined) {
            let data: IUnitePrestationsMedicaments = {
                unite: this.unitePrestation,
                //medicaments: this.medicamentsChoisis,
                prestations: this.prestationsChoisiesAvantPagination
            };
            console.log('data1', data);

            // this.subscribeToSaveResponse(this.unitePrestationService.updateUnitePrestation(data));
            this.unitePrestationService.updateUnitePrestation(data).subscribe(
                (res: HttpResponse<any>) => {
                    this.onSaveSuccessAndShow('Une unite de prestation a été modifié avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            if (this.nbre === '') {
                //if (this.unitePrestation.typeService.categorie === 'PRESTATION') {
                this.jhiAlertService.error('Vous devez au moins cocher une pretation.', null, null);
                // }
                /* if (this.unitePrestation.typeService.categorie === 'MEDICAMENT') {
                    this.jhiAlertService.error('Vous devez au moins coché un médicament.', null, null);
                }*/
                this.isSaving = false;
                return;
            }
            let data: IUnitePrestationsMedicaments = {
                unite: this.unitePrestation,
                //medicaments: this.medicamentsChoisis,
                prestations: this.prestationsChoisies
            };
            console.log('data', data);

            // this.subscribeToSaveResponse(this.unitePrestationService.createUnitePrestation(data));
            this.unitePrestationService.createUnitePrestation(data).subscribe(
                (res: HttpResponse<any>) => {
                    this.onSaveSuccessAndShow('Une unite de prestation a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        }
    }

    loadAll() {
        this.unitePrestationService
            .querySearch(this.motCle, {
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IPrestation[]>) => this.paginatePrestations(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    recherche() {
        this.loadAll();
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IUnitePrestation>>) {
        result.subscribe((res: HttpResponse<IUnitePrestation>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackTypeServiceById(index: number, item: ITypeService) {
        return item.id;
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }
    sortMed() {
        const result = [this.predicateMed + ',' + (this.reverseMed ? 'asc' : 'desc')];
        if (this.predicateMed !== 'id') {
            result.push('id');
        }
        return result;
    }
    ////Pagin Prestation
    loadAllPrestations() {
        this.prestationService
            .query({
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IPrestation[]>) => this.paginatePrestations(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    loadPagePrestations(page: number) {
        this.page = page;
        // this.loadAllPrestations();
        if (page !== this.previousPage) {
            this.previousPage = page;
            this.transitionPrestations();
        }
    }

    transitionPrestations() {
        /* this.router.navigate(['/prestations'], {
            queryParams: {
                page: this.page,
                size: this.itemsPerPage,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        }); */
        //this.prestations = [];
        this.loadAllPrestations();
    }

    effacer(): void {
        this.motCle = '';
        this.loadAll();
    }

    clearPrestations() {
        this.page = 0;
        this.router.navigate([
            '/prestation',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAllPrestations();
    }
    /*protected paginatePrestations(data: IPrestation[], headers: HttpHeaders) {
        console.log("paginat")
        this.prestations=[]
        //console.log('res.body',data)
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        //console.log('total----- ' + parseInt(headers.get('X-Total-Count'), 10));
        // // this.prestations = data;
        // alert(this.prestations.length);
        for (let i = 0; i < data.length; i++) {
            this.prestations.push(data[i]);
           // console.log("pressss",this.prestations)
        }

        if (this.prestationsChoisies !== undefined && this.prestationsChoisies !== null && this.prestationsChoisies.length > 0) {
            for (const prest of this.prestations) {
                prest.isChecked = false;
                for (const prestC of this.prestationsChoisies) {
                    if (prest.id === prestC.id) {
                        prest.isChecked = true;
                        break;
                    }
                }
            }
        }
        if (this.prestations !== undefined && this.prestations !== null && this.prestations.length > 0) {
            let idPrestations: string;
            idPrestations = '';
            for (const prest of this.prestations) {
                if (idPrestations === '') {
                    idPrestations = prest.id;
                } else {
                    idPrestations = idPrestations + '-' + prest.id;
                }
            }
            if (this.unitePrestation.id !== undefined) {
                this.prestationsDejaChoisies = [];
                this.prestationsChoisies = [];
                this.uniteprestationPrestationService.queryPrestationsByUnitePrestation(this.unitePrestation.id, idPrestations).subscribe(
                    (res: HttpResponse<IUnitePrestation[]>) => {
                        this.prestationsDejaChoisies = res.body;
                        console.log('this.prestationsDejaChoisies ',this.prestationsDejaChoisies )
                        //let temoin = false;
                        if (this.prestationsDejaChoisies.length > 0) {
                            for (const prest of this.prestations) {
                                prest.isChecked = false;
                                for (const prestD of this.prestationsDejaChoisies) {
                                    if (prest.id === prestD.id) {
                                        prest.isChecked = true;
                                        this.prestationsChoisies.push(prest);
                                        break;
                                    }
                                }
                            }
                        }
                    },
                    (res: HttpErrorResponse) => this.onError(res.message)
                );
            }
        }
    }*/

    /*protected paginatePrestations(data: IPrestation[], headers: HttpHeaders) {
        console.log("paginat")
      
        this.prestationsChoisiesAvantPagination = this.prestationsChoisies;
        console.log("prestationsChoisiesAvantPagination",this.prestationsChoisiesAvantPagination)
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
    
        // Réinitialiser la liste des prestations
        this.prestations = [];
    
        for (let i = 0; i < data.length; i++) {
            this.prestations.push(data[i]);
        }

          // Sauvegarder les prestations déjà choisies avant la pagination
          if (this.prestationsChoisies !== undefined && this.prestationsChoisies !== null && this.prestationsChoisies.length > 0) {
            for (const prest of this.prestations) {
                prest.isChecked = false;
                for (const prestC of this.prestationsChoisies) {
                    if (prest.id === prestC.id) {
                        prest.isChecked = true;
                        break;
                    }
                }
            }
        }
       

        if (this.prestations !== undefined && this.prestations !== null && this.prestations.length > 0) {
            let idPrestations: string;
            idPrestations = '';
            for (const prest of this.prestations) {
                if (idPrestations === '') {
                    idPrestations = prest.id;
                } else {
                    idPrestations = idPrestations + '-' + prest.id;
                }
            }
            if (this.unitePrestation.id !== undefined) {
                //this.prestationsDejaChoisies = [];
                //this.prestationsChoisies = [];

                  // Intégrer les prestations déjà choisies dans la nouvelle liste paginée
        if (this.prestationsChoisies.length > 0) {
            for (const prest of this.prestations) {
                prest.isChecked = false;
                for (const prestC of this.prestationsChoisiesAvantPagination) {
                    if (prest.id === prestC.id) {
                        prest.isChecked = true;
                        this.prestationsChoisies.push(prest);
                        this.prestationsChoisiesAvantPagination.push(prest)
                        break;
                    }
                }
            }
        }
                this.uniteprestationPrestationService.queryPrestationsByUnitePrestation(this.unitePrestation.id, idPrestations).subscribe(
                    (res: HttpResponse<IUnitePrestation[]>) => {
                        this.prestationsDejaChoisies = res.body;
                        console.log('this.prestationsDejaChoisies ',this.prestationsDejaChoisies )
                        //let temoin = false;
                        if (this.prestationsDejaChoisies.length > 0) {
                            for (const prest of this.prestations) {
                                prest.isChecked = false;
                                for (const prestD of this.prestationsDejaChoisies) {
                                    if (prest.id === prestD.id) {
                                        prest.isChecked = true;
                                        this.prestationsChoisies.push(prest);
                                        this.prestationsChoisiesAvantPagination.push(prest)
                                        break;
                                    }
                                }
                            }
                        }
                    },
                    (res: HttpErrorResponse) => this.onError(res.message)
                );
            }
        }
    
      
    
        // Continuer avec le traitement des prestations si nécessaire
    }*/

    protected paginatePrestations(data: IPrestation[], headers: HttpHeaders) {
        console.log('paginat');

        this.prestationsChoisiesAvantPagination = this.prestationsChoisies;
        console.log('prestationsChoisiesAvantPagination', this.prestationsChoisiesAvantPagination);
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);

        // Réinitialiser la liste des prestations
        this.prestations = [];

        for (let i = 0; i < data.length; i++) {
            this.prestations.push(data[i]);
        }

        // Sauvegarder les prestations déjà choisies avant la pagination
        if (this.prestationsChoisies !== undefined && this.prestationsChoisies !== null && this.prestationsChoisies.length > 0) {
            for (const prest of this.prestations) {
                prest.isChecked = false;
                for (const prestC of this.prestationsChoisies) {
                    if (prest.id === prestC.id) {
                        prest.isChecked = true;
                        break;
                    }
                }
            }
        }

        if (this.prestations !== undefined && this.prestations !== null && this.prestations.length > 0) {
            let idPrestations: string;
            idPrestations = '';
            for (const prest of this.prestations) {
                if (idPrestations === '') {
                    idPrestations = prest.id;
                } else {
                    idPrestations = idPrestations + '-' + prest.id;
                }
            }
            if (this.unitePrestation.id !== undefined) {
                //this.prestationsDejaChoisies = [];
                //this.prestationsChoisies = [];

                // Intégrer les prestations déjà choisies dans la nouvelle liste paginée
                if (this.prestationsChoisies.length > 0) {
                    for (const prest of this.prestations) {
                        prest.isChecked = false;
                        for (const prestC of this.prestationsChoisiesAvantPagination) {
                            if (prest.id === prestC.id) {
                                prest.isChecked = true;
                                this.prestationsChoisies.push(prest);
                                this.prestationsChoisiesAvantPagination = this.prestationsChoisies;
                                break;
                            }
                        }
                    }
                }
                this.uniteprestationPrestationService.queryPrestationsByUnitePrestation(this.unitePrestation.id, idPrestations).subscribe(
                    (res: HttpResponse<IUnitePrestation[]>) => {
                        this.prestationsDejaChoisies = res.body;
                        console.log('this.prestationsDejaChoisies ', this.prestationsDejaChoisies);
                        //let temoin = false;
                        if (this.prestationsDejaChoisies.length > 0) {
                            for (const prest of this.prestations) {
                                prest.isChecked = false;
                                for (const prestD of this.prestationsDejaChoisies) {
                                    if (prest.id === prestD.id) {
                                        prest.isChecked = true;
                                        this.prestationsChoisies.push(prest);
                                        this.prestationsChoisiesAvantPagination = this.prestationsChoisies;
                                        break;
                                    }
                                }
                            }
                        }
                    },
                    (res: HttpErrorResponse) => this.onError(res.message)
                );
            }
        }

        // Continuer avec le traitement des prestations si nécessaire
    }

    ///////Pagin Medicament
    loadAllMedicaments() {
        this.medicamentService
            .query({
                page: this.pageMed - 1,
                size: this.itemsPerPageMed,
                sort: this.sortMed()
            })
            .subscribe(
                (res: HttpResponse<IMedicament[]>) => this.paginateMedicaments(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        this.isSaving = false;
    }

    loadPageMedicaments(page: number) {
        this.pageMed = page;
        // this.loadAllMedicaments();
        if (page !== this.previousPageMed) {
            this.previousPageMed = page;
            this.transitionMedicaments();
        }
    }

    transitionMedicaments() {
        /*  this.router.navigate(['/medicaments'], {
            queryParams: {
                page: this.pageMed,
                size: this.itemsPerPageMed,
                sort: this.predicateMed + ',' + (this.reverseMed ? 'asc' : 'desc')
            }
        }); */
        this.medicaments = [];
        this.loadAllMedicaments();
    }

    clearMedicaments() {
        this.page = 0;
        this.router.navigate([
            '/medicement',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAllMedicaments();
    }
    protected paginateMedicaments(data: IMedicament[], headers: HttpHeaders) {
        this.linksMed = this.parseLinks.parse(headers.get('link'));
        this.totalItemsMed = parseInt(headers.get('X-Total-Count'), 10);
        // this.medicaments = data;
        for (let i = 0; i < data.length; i++) {
            this.medicaments.push(data[i]);
        }
        if (this.unitePrestation.id !== undefined) {
        } else {
        }

        if (this.medicaments !== undefined && this.medicaments !== null && this.medicaments.length > 0) {
            if (this.medicamentsChoisis !== undefined && this.medicamentsChoisis !== null && this.medicamentsChoisis.length > 0) {
                for (const med of this.medicaments) {
                    med.isChecked = false;
                    for (const medC of this.medicamentsChoisis) {
                        if (med.id === medC.id) {
                            med.isChecked = true;
                            break;
                        }
                    }
                }
            }
        }

        if (this.medicaments !== undefined && this.medicaments !== null && this.medicaments.length > 0) {
            let idMedicaments: string;
            idMedicaments = '';
            for (const med of this.medicaments) {
                if (idMedicaments === '') {
                    idMedicaments = med.id;
                } else {
                    idMedicaments = idMedicaments + '-' + med.id;
                }
            }
            //AJOUT BIG - TEST SI NEW SERVICE OFFERT
            /* if (this.unitePrestation.id !== undefined) {
                this.medicamentsDejaChoisis = []; // BIG - MODIF
                this.medicamentsChoisis = []; // BIG - MODIF
                this.uniteprestationMedicamentService.queryMedicamentsByUnitePrestation(this.unitePrestation.id, idMedicaments).subscribe(
                    (res: HttpResponse<IUnitePrestation[]>) => {
                        this.medicamentsDejaChoisis = res.body;
                        //let temoin = false;
                        if (this.medicamentsDejaChoisis.length > 0) {
                            for (const med of this.medicaments) {
                                med.isChecked = false;
                                for (const medD of this.medicamentsDejaChoisis) {
                                    if (med.id === medD.id) {
                                        med.isChecked = true;
                                        this.medicamentsChoisis.push(med); //BIG
                                        break;
                                    }

                                  
                                }
                            }
                        }
                    },
                    (res: HttpErrorResponse) => this.onError(res.message)
                );
            }*/
        }
    }

    choix(typeService: ITypeService) {
        // this.pageSize = 20;
        // this.pageSizeMed = 5;
        this.prestations = [];
        this.medicaments = [];
        if (typeService.categorie === 'PRESTATION') {
            this.prestations = [];
            this.loadAllPrestations();
        } else if (typeService.categorie === 'MEDICAMENT') {
            this.medicaments = [];
            this.loadAllMedicaments();
        }
    }

    selectAll(event) {}

    add(event, serv) {
        console.log('add - this.prestationsDejaChoisies ', this.prestationsDejaChoisies);
        //if (this.unitePrestation.typeService.categorie === 'PRESTATION') {
        if (event.target.checked === true) {
            serv.isChecked = true;
            this.prestationsChoisies.push(serv);
            this.prestationsChoisiesAvantPagination = this.prestationsChoisies;
            console.log('add - this.prestationsChoisiesAvantPagination ', this.prestationsChoisiesAvantPagination);
        } else {
            this.allItemsSelected = false;
            for (let i = 0; i < this.prestationsChoisies.length; i++) {
                if (this.prestationsChoisies[i].id === serv.id) {
                    serv.isChecked = false;
                    this.prestationsChoisies.splice(i, 1);
                    this.prestationsChoisiesAvantPagination = this.prestationsChoisies;
                    console.log('elseadd - this.prestationsChoisiesAvantPagination ', this.prestationsChoisiesAvantPagination);

                    break;
                }
            }
        }
        if (this.prestationsChoisies.length > 0) {
            this.nbre = '' + this.prestationsChoisies.length;
        } else {
            this.nbre = '';
        }

        console.log('add - this.prestationsChoisies ', this.prestationsChoisies);
        console.log('add - this.prestationsChoisies ', this.prestationsChoisiesAvantPagination);
        // }
        /* else if (this.unitePrestation.typeService.categorie === 'MEDICAMENT') {
            if (event.target.checked === true) {
                serv.isChecked = true;
                console.log('test');
                this.medicamentsChoisis.push(serv);
            } else {
                this.allItemsSelected = false;
                for (let i = 0; i < this.medicamentsChoisis.length; i++) {
                    if (this.medicamentsChoisis[i] === serv) {
                        serv.isChecked = false;
                        this.medicamentsChoisis.splice(i, 1);
                        break;
                    }
                }
            }
            if (this.medicamentsChoisis.length > 0) {
                this.nbre = '' + this.medicamentsChoisis.length;
            } else {
                this.nbre = '';
            }

            console.log('this.medicamentsDejaChoisis ', this.medicamentsDejaChoisis);
            console.log('this.medicamentsChoisis ', this.medicamentsChoisis);
        }*/
    }

    protected onSaveSuccessAndShow(successMessage: string) {
        this.isSaving = false;
        this.previousState();
        this.onMessageSuccess(successMessage);
    }

    protected onMessageSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }
}
