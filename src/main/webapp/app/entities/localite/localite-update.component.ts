import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { JhiAlertService } from 'ng-jhipster';
import { ILocalite } from 'app/shared/model/localite.model';
import { LocaliteService } from './localite.service';
import { ITypeLocalite } from 'app/shared/model/type-localite.model';
import { TypeLocaliteService } from 'app/entities/type-localite';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { TableValeurService } from '../table-valeur';
import { NgbDatepickerConfig, NgbCalendar, NgbDateParserFormatter, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { StateStorageService } from 'app/core';

@Component({
    selector: 'jhi-localite-update',
    templateUrl: './localite-update.component.html',
    providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }, NgbActiveModal]
})
export class LocaliteUpdateComponent implements OnInit {
    localite: ILocalite;
    isSaving: boolean;

    localites: ILocalite[];
    localiteRattachements: ILocalite[];

    typeLocalites: ITypeLocalite[];
    insertDateDp: any;
    updateDateDp: any;
    pays: ITableValeur[];

    id_structure_connect: number;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected localiteService: LocaliteService,
        protected typeLocaliteService: TypeLocaliteService,
        protected tableValeurService: TableValeurService,
        protected activatedRoute: ActivatedRoute,
        config: NgbDatepickerConfig,
        calendar: NgbCalendar,
        private stateStorageService: StateStorageService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher

        this.activatedRoute.data.subscribe(({ localite }) => {
            this.localite = localite;
            this.getLocaliteRattachement(this.localite.type);
            console.log('::::::::::LOCALITE :::::::::::::', this.localite);
        });
        this.localiteService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ILocalite[]>) => mayBeOk.ok),
                map((response: HttpResponse<ILocalite[]>) => response.body)
            )
            .subscribe(
                (res: ILocalite[]) => (this.localites = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );

        this.typeLocaliteService
            .query()
            .subscribe(
                (res: HttpResponse<ITypeLocalite[]>) => (this.typeLocalites = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );

        // this.localiteService
        // .query()
        // .pipe(
        //     filter((mayBeOk: HttpResponse<ILocalite[]>) => mayBeOk.ok),
        //     map((response: HttpResponse<ILocalite[]>) => response.body)
        // )
        // .subscribe((res: ILocalite[]) => (this.localiteRattachements = res), (res: HttpErrorResponse) => this.onError(res.message));

        this.getPays();
    }

    locRat(locRat: ILocalite) {
        this.localite.localiteRattachement = locRat;
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.localite.id !== undefined) {
            // UserUpdate Connecté --- MYC
            this.localite.updateUserId = this.id_structure_connect;
            // this.subscribeToSaveResponse(this.localiteService.update(this.localite));
            this.localiteService.update(this.localite).subscribe(
                (res: HttpResponse<ILocalite>) => {
                    this.onSaveSuccessAndShow('Un localite a été modifiée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            // UserInsert Connecté --- MYC
            this.localite.insertUserId = this.id_structure_connect;
            // this.subscribeToSaveResponse(this.localiteService.create(this.localite));
            this.localiteService.create(this.localite).subscribe(
                (res: HttpResponse<ILocalite>) => {
                    this.onSaveSuccessAndShow('Un nouvel localite a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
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

    getPays() {
        this.tableValeurService.findPays().subscribe(
            (res: HttpResponse<ITableValeur[]>) => {
                this.pays = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => {}
        );
    }

    getLocaliteRattachement(typeLocalite) {
        console.log('::::::::::::::::', typeLocalite);
        this.localite.type = typeLocalite;
        this.localiteRattachements = [];
        switch (typeLocalite.code) {
            case 'RG': {
                this.localiteService.findLocalitesByType('NT').subscribe(
                    (res: HttpResponse<ILocalite[]>) => {
                        this.localiteRattachements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                    },
                    (res: HttpErrorResponse) => {}
                );
                break;
                // break;
            }
            case 'DP': {
                this.localiteService.findLocalitesByType('RG').subscribe(
                    (res: HttpResponse<ILocalite[]>) => {
                        this.localiteRattachements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                    },
                    (res: HttpErrorResponse) => {}
                );
                break;
            }
            case 'AR': {
                this.localiteService.findLocalitesByType('DP').subscribe(
                    (res: HttpResponse<ILocalite[]>) => {
                        this.localiteRattachements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                    },
                    (res: HttpErrorResponse) => {}
                );
                break;
            }

            case 'CM': {
                this.localiteService.findLocalitesByType('AR').subscribe(
                    (res: HttpResponse<ILocalite[]>) => {
                        this.localiteRattachements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                    },
                    (res: HttpErrorResponse) => {}
                );
                break;
            }

            case 'VL': {
                this.localiteService.findLocalitesByType('CM').subscribe(
                    (res: HttpResponse<ILocalite[]>) => {
                        this.localiteRattachements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                    },
                    (res: HttpErrorResponse) => {}
                );
                break;
            }

            case 'NT': {
                this.localiteService.findLocalitesByType('NT').subscribe(
                    (res: HttpResponse<ILocalite[]>) => {
                        this.localiteRattachements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                    },
                    (res: HttpErrorResponse) => {}
                );
                break;
            }
            default: {
                //statements;
                break;
            }
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ILocalite>>) {
        result.subscribe((res: HttpResponse<ILocalite>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackLocaliteById(index: number, item: ILocalite) {
        return item.id;
    }

    trackTypeLocaliteById(index: number, item: ITypeLocalite) {
        return item.id;
    }
}
