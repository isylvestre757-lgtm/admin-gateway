import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { IClasse } from 'app/shared/model/classe.model';
import { ClasseService } from './classe.service';
import { TypePlanComptableService } from '../type-plan-comptable/type-plan-comptable.service';
import { ITypePlanComptable } from 'app/shared/model/type-plan-comptable.model';
import { JhiAlertService } from 'ng-jhipster/src/service/alert.service';

@Component({
    selector: 'jhi-classe-update',
    templateUrl: './classe-update.component.html'
})
export class ClasseUpdateComponent implements OnInit {
    classe: IClasse;
    isSaving: boolean;
    typeplancomptables: ITypePlanComptable[];

    constructor(
        protected classeService: ClasseService,
        protected typePlanComptableService: TypePlanComptableService,
        protected jhiAlertService: JhiAlertService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ classe }) => {
            this.classe = classe;
        });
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
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.classe.id !== undefined) {
            this.subscribeToSaveResponse(this.classeService.update(this.classe));
        } else {
            this.subscribeToSaveResponse(this.classeService.create(this.classe));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IClasse>>) {
        result.subscribe((res: HttpResponse<IClasse>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackTypePlanComptableById(index: number, item: ITypePlanComptable) {
        return item.id;
    }
}
