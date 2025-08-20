import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService, JhiEventManager, JhiParseLinks } from 'ng-jhipster';
import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { ServiceOffertService } from './service-offert.service';
import { ITypeService } from 'app/shared/model/type-service.model';
import { TypeServiceService } from 'app/entities/type-service';
import { IPrestation } from 'app/shared/model/prestation.model';
import { ITEMS_PER_PAGE } from 'app/shared';
import { PrestationService } from '../prestation';
import { IMedicament } from 'app/shared/model/medicament.model';
import { MedicamentService } from '../medicament/medicament.service';
import { IServicePrestationsMedicaments } from 'app/shared/model/service-prestations-medicaments.model';
import { ServiceoffertMedicamentService } from '../serviceoffert-medicament/serviceoffert-medicament.service';
import { ServiceoffertPrestationService } from '../serviceoffert-prestation/serviceoffert-prestation.service';

@Component({
    selector: 'jhi-service-offert-update',
    templateUrl: './service-offert-update.component.html',
    styleUrls: ['./service-offert.scss']
})
export class ServiceOffertUpdateComponent implements OnInit {
    serviceOffert: IServiceOffert;
    isSaving: boolean;

    typeservices: ITypeService[];

    prestations: any[];

    prestationsChoisies: any[];

    medicaments: any[];

    medicamentsChoisis: any[];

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

    constructor(
        protected serviceoffertMedicamentService: ServiceoffertMedicamentService,
        protected serviceoffertPrestationService: ServiceoffertPrestationService,
        protected medicamentService: MedicamentService,
        protected prestationService: PrestationService,
        protected jhiAlertService: JhiAlertService,
        protected serviceOffertService: ServiceOffertService,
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
        this.prestations = new Array();
        this.prestationsChoisies = new Array();
        this.medicaments = new Array();
        this.medicamentsChoisis = new Array();
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ serviceOffert }) => {
            this.serviceOffert = serviceOffert;
            if (this.serviceOffert.id !== undefined) {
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
                this.choix(this.serviceOffert.typeService);
            }
        });
        this.typeServiceService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypeService[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypeService[]>) => response.body)
            )
            .subscribe(
                (res: ITypeService[]) => (this.typeservices = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.serviceOffert.id !== undefined) {
            // if (this.nbre === '') {
            //     if (this.serviceOffert.typeService.categorie === 'PRESTATION') {
            //         this.jhiAlertService.error('Vous devez au moins coché une pretation.', null, null);
            //     }
            //     if (this.serviceOffert.typeService.categorie === 'MEDICAMENT') {
            //         this.jhiAlertService.error('Vous devez au moins coché un médicament.', null, null);
            //     }
            //     this.isSaving = false;
            //     return;
            // }
            let data: IServicePrestationsMedicaments = {
                service: this.serviceOffert,
                medicaments: this.medicamentsChoisis,
                prestations: this.prestationsChoisies
            };

            console.log('this.serviceOffert.id !== undefined');
            console.log('this.medicamentsDejaChoisis ', this.medicamentsDejaChoisis);
            console.log('this.medicamentsChoisis ', this.medicamentsChoisis);

            console.log('this.prestationsDejaChoisies ', this.prestationsDejaChoisies);
            console.log('this.prestationsChoisies ', this.prestationsChoisies);

            // this.subscribeToSaveResponse(this.serviceOffertService.updateServiceOffert(data));
            this.serviceOffertService.updateServiceOffert(data).subscribe(
                (res: HttpResponse<any>) => {
                    this.onSaveSuccessAndShow('Un service offert a été modifié avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            if (this.nbre === '') {
                if (this.serviceOffert.typeService.categorie === 'PRESTATION') {
                    this.jhiAlertService.error('Vous devez au moins coché une pretation.', null, null);
                }
                if (this.serviceOffert.typeService.categorie === 'MEDICAMENT') {
                    this.jhiAlertService.error('Vous devez au moins coché un médicament.', null, null);
                }
                this.isSaving = false;
                return;
            }
            let data: IServicePrestationsMedicaments = {
                service: this.serviceOffert,
                medicaments: this.medicamentsChoisis,
                prestations: this.prestationsChoisies
            };

            // this.subscribeToSaveResponse(this.serviceOffertService.createServiceOffert(data));
            this.serviceOffertService.createServiceOffert(data).subscribe(
                (res: HttpResponse<any>) => {
                    this.onSaveSuccessAndShow('Un service offert a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IServiceOffert>>) {
        result.subscribe((res: HttpResponse<IServiceOffert>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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
        this.prestations = [];
        this.loadAllPrestations();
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
    protected paginatePrestations(data: IPrestation[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        console.log('total----- ' + parseInt(headers.get('X-Total-Count'), 10));
        // // this.prestations = data;
        // alert(this.prestations.length);
        for (let i = 0; i < data.length; i++) {
            this.prestations.push(data[i]);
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
            //TEST SI NEW SERVICE OFFERT
            if (this.serviceOffert.id !== undefined) {
                this.prestationsDejaChoisies = [];
                this.prestationsChoisies = [];
                this.serviceoffertPrestationService.queryPrestationsByServiceOffert(this.serviceOffert.id, idPrestations).subscribe(
                    (res: HttpResponse<IServiceOffert[]>) => {
                        this.prestationsDejaChoisies = res.body;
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
        if (this.serviceOffert.id !== undefined) {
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
            if (this.serviceOffert.id !== undefined) {
                this.medicamentsDejaChoisis = []; // BIG - MODIF
                this.medicamentsChoisis = []; // BIG - MODIF
                this.serviceoffertMedicamentService.queryMedicamentsByServiceOffert(this.serviceOffert.id, idMedicaments).subscribe(
                    (res: HttpResponse<IServiceOffert[]>) => {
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

                                    /*
                                    let temoin = false;
                                    for (const medC of this.medicamentsChoisis) {
                                        if (medC.id === medD.id) {
                                            temoin = true;
                                        }
                                    }
                                    if (!temoin) {
                                        console.log('toto');
                                        this.medicamentsChoisis.push(med);
                                    }
                                    */
                                }
                            }
                        }
                    },
                    (res: HttpErrorResponse) => this.onError(res.message)
                );
            }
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
        if (this.serviceOffert.typeService.categorie === 'PRESTATION') {
            if (event.target.checked === true) {
                serv.isChecked = true;
                this.prestationsChoisies.push(serv);
            } else {
                this.allItemsSelected = false;
                for (let i = 0; i < this.prestationsChoisies.length; i++) {
                    if (this.prestationsChoisies[i] === serv) {
                        serv.isChecked = false;
                        this.prestationsChoisies.splice(i, 1);
                        break;
                    }
                }
            }
            if (this.prestationsChoisies.length > 0) {
                this.nbre = '' + this.prestationsChoisies.length;
            } else {
                this.nbre = '';
            }

            console.log('add - this.prestationsDejaChoisies ', this.prestationsDejaChoisies);
            console.log('add - this.prestationsChoisies ', this.prestationsChoisies);
        } else if (this.serviceOffert.typeService.categorie === 'MEDICAMENT') {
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
        }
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
