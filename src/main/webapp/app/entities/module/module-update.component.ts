import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JhiAlertService } from 'ng-jhipster';

import { IModule } from 'app/shared/model/module.model';
import { ModuleService } from './module.service';
import { IAppli } from 'app/shared/model/appli.model';
import { AppliService } from 'app/entities/appli';

@Component({
    selector: 'jhi-module-update',
    templateUrl: './module-update.component.html'
})
export class ModuleUpdateComponent implements OnInit {
    module: IModule;
    isSaving: boolean;

    applis: IAppli[];
    appli: IAppli;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected moduleService: ModuleService,
        protected appliService: AppliService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ module }) => {
            this.module = module;
        });
        this.appliService.query().subscribe(
            (res: HttpResponse<IAppli[]>) => {
                this.applis = res.body.sort((a, b) => (a.name < b.name ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.module.id !== undefined) {
            this.subscribeToSaveResponse(this.moduleService.update(this.module));
        } else {
            this.subscribeToSaveResponse(this.moduleService.create(this.module));
            console.log(this.module.appli.name);
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IModule>>) {
        result.subscribe((res: HttpResponse<IModule>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError(res));
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError(errorMessage: HttpErrorResponse) {
        this.isSaving = false;
        let ch = errorMessage.error.detail;
        if (ch.indexOf('ConstraintViolationException') > 0) {
            this.jhiAlertService.error(
                "Impossible d'enregistrer ce module. Le numéro d'ordre doit être unique. Merci de revoir la saisie.",
                null,
                null
            );
        } else {
            this.jhiAlertService.error(errorMessage.message, null, null);
        }
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackAppliById(index: number, item: IAppli) {
        return item.id;
    }
}
