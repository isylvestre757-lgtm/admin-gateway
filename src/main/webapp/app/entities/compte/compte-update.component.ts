import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { ICompte } from 'app/shared/model/compte.model';
import { CompteService } from './compte.service';
import { IClasse } from 'app/shared/model/classe.model';
import { ClasseService } from 'app/entities/classe';
import { ITypeCompte } from 'app/shared/model/type-compte.model';
import { TypeCompteService } from 'app/entities/type-compte';
import { TypePlanComptableService } from '../type-plan-comptable';
import { ITypePlanComptable } from 'app/shared/model/type-plan-comptable.model';
import { ICategorieCompte } from 'app/shared/model/categorie-compte.model';

@Component({
    selector: 'jhi-compte-update',
    templateUrl: './compte-update.component.html'
})
export class CompteUpdateComponent implements OnInit {
    compte: ICompte;
    isSaving: boolean;

    comptes: ICompte[];

    classes: IClasse[];

    typecomptes: ITypeCompte[];
    typeplancomptables: ITypePlanComptable[];

    isVisible: boolean;
    categorieCompte: ICategorieCompte;
    constructor(
        protected jhiAlertService: JhiAlertService,
        protected compteService: CompteService,
        protected classeService: ClasseService,
        protected typeCompteService: TypeCompteService,
        protected typePlanComptableService: TypePlanComptableService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ compte }) => {
            this.compte = compte;
            if (this.compte.compteAffilie != undefined) this.isVisible = false;
            else this.isVisible = true;
        });
        this.classeService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IClasse[]>) => mayBeOk.ok),
                map((response: HttpResponse<IClasse[]>) => response.body)
            )
            .subscribe(
                (res: IClasse[]) =>
                    (this.classes = res.filter(classes => classes.typePlanComptable.id === this.compte.typePlanComptable.id)),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        this.typeCompteService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypeCompte[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypeCompte[]>) => response.body)
            )
            .subscribe((res: ITypeCompte[]) => (this.typecomptes = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.typePlanComptableService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypePlanComptable[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypePlanComptable[]>) => response.body)
            )
            .subscribe(
                (res: ITypePlanComptable[]) => (this.typeplancomptables = res),
                (res: HttpErrorResponse) => this.onError(res.message)
            );

        this.getComptesByTypeCompte(this.compte.typeCompte.niveau, this.compte.typePlanComptable.id);
        this.compteService.findCategorieCompte('ADMIN').subscribe(
            (res: HttpResponse<ICategorieCompte>) => {
                this.categorieCompte = res.body;
                this.compte.categorieCompte = this.categorieCompte;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.compte.id !== undefined) {
            this.subscribeToSaveResponse(this.compteService.update(this.compte));
        } else {
            this.subscribeToSaveResponse(this.compteService.create(this.compte));
        }
    }

    getComptesByTypeCompte(niveau: number, idTypePlanComptable: number) {
        switch (niveau) {
            case 1: {
                this.isVisible = true;
                break;
            }
            case 2: {
                this.isVisible = false;
                this.compteService.findCompteAffilieTypeCompte(1, idTypePlanComptable).subscribe(
                    (res: HttpResponse<ICompte[]>) => {
                        this.comptes = res.body;
                    },
                    (res: HttpErrorResponse) => this.onError(res.message)
                );
                break;
            }
            case 10: {
                this.isVisible = false;
                this.compteService.findCompteAffilieTypeCompte(2, idTypePlanComptable).subscribe(
                    (res: HttpResponse<ICompte[]>) => {
                        this.comptes = res.body;
                    },
                    (res: HttpErrorResponse) => this.onError(res.message)
                );
                break;
            }
            default: {
                this.isVisible = true;
                break;
            }
        }
    }

    trackCompteById(index: number, item: ICompte) {
        return item.id;
    }

    trackClasseById(index: number, item: IClasse) {
        return item.id;
    }

    trackTypeCompteById(index: number, item: ITypeCompte) {
        return item.id;
    }

    trackTypePlanComptableById(index: number, item: ITypePlanComptable) {
        return item.id;
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ICompte>>) {
        result.subscribe((res: HttpResponse<ICompte>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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
}
