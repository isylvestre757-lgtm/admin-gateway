import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JhiAlertService } from 'ng-jhipster';

import { IFonctionnalite } from 'app/shared/model/fonctionnalite.model';
import { FonctionnaliteService } from './fonctionnalite.service';
import { IModule } from 'app/shared/model/module.model';
import { ModuleService } from 'app/entities/module';
import { AppliService } from 'app/entities/appli';
import { IAppli, Appli } from 'app/shared/model/appli.model';

@Component({
    selector: 'jhi-fonctionnalite-update',
    templateUrl: './fonctionnalite-update.component.html'
})
export class FonctionnaliteUpdateComponent implements OnInit {
    fonctionnalite: IFonctionnalite;
    isSaving: boolean;

    modules: IModule[];

    modulesAppli: IModule[];

    applis: IAppli[];
    appli: IAppli;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected fonctionnaliteService: FonctionnaliteService,
        protected moduleService: ModuleService,
        protected appliService: AppliService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ fonctionnalite }) => {
            this.fonctionnalite = fonctionnalite;
        });
        this.moduleService.query().subscribe(
            (res: HttpResponse<IModule[]>) => {
                this.modules = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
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
        /* if (
            this.appli.id !== null &&
            this.appli.id !== undefined &&
            this.fonctionnalite.module.id !== null &&
            this.fonctionnalite.module.id !== undefined
        ) {
            this.isSaving = true;
            if (this.fonctionnalite.id !== undefined) {
                this.subscribeToSaveResponse(this.fonctionnaliteService.update(this.fonctionnalite));
            } else {
                this.subscribeToSaveResponse(this.fonctionnaliteService.create(this.fonctionnalite));
            }
        } else {
            if (this.appli.id === null || this.appli.id === undefined) {
                this.jhiAlertService.error('Vous devez dabord choisir une application.', null, null);
            } else if (this.fonctionnalite.module.id === null || this.fonctionnalite.module.id === undefined) {
                this.jhiAlertService.error('Vous devez dabord choisir un module.', null, null);
            }
        } */
        this.isSaving = true;
        if (this.fonctionnalite.id !== undefined) {
            this.subscribeToSaveResponse(this.fonctionnaliteService.update(this.fonctionnalite));
        } else {
            this.subscribeToSaveResponse(this.fonctionnaliteService.create(this.fonctionnalite));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IFonctionnalite>>) {
        result.subscribe((res: HttpResponse<IFonctionnalite>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackModuleById(index: number, item: IModule) {
        return item.id;
    }

    trackAppliById(index: number, item: IAppli) {
        return item.id;
    }

    getModuleAppli(id: number) {
        if (id !== null) {
            this.modulesAppli = this.modules.filter(module => module.appli.id === id);
        } else {
            // console.log(id);
            this.modulesAppli = null;
            this.fonctionnalite.module = null;
        }
    }
}
