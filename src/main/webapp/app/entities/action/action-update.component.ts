import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JhiAlertService } from 'ng-jhipster';

import { IAction } from 'app/shared/model/action.model';
import { ActionService } from './action.service';
import { IFonctionnalite } from 'app/shared/model/fonctionnalite.model';
import { FonctionnaliteService } from 'app/entities/fonctionnalite';
import { IModule } from 'app/shared/model/module.model';
import { ModuleService } from 'app/entities/module';
import { AppliService } from 'app/entities/appli';
import { IAppli } from 'app/shared/model/appli.model';
import { ICategorie } from 'app/shared/model/categorie.model';
import { CategorieService } from '../categorie/categorie.service';
import { filter, map } from 'rxjs/operators';

@Component({
    selector: 'jhi-action-update',
    templateUrl: './action-update.component.html'
})
export class ActionUpdateComponent implements OnInit {
    action: IAction;
    isSaving: boolean;

    modules: IModule[];

    applis: IAppli[];
    appli: IAppli;

    fonctionnalites: IFonctionnalite[];

    modulesAppli: IModule[];
    module: IModule;

    fonctionnalitesModule: IFonctionnalite[];

    categories: ICategorie[];
    categoriesFiltre: ICategorie[];
    categorie: ICategorie;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected actionService: ActionService,
        protected fonctionnaliteService: FonctionnaliteService,
        protected moduleService: ModuleService,
        protected appliService: AppliService,
        protected categorieService: CategorieService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ action }) => {
            this.action = action;
        });
        this.fonctionnaliteService.query().subscribe(
            (res: HttpResponse<IFonctionnalite[]>) => {
                this.fonctionnalites = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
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
        this.categorieService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ICategorie[]>) => mayBeOk.ok),
                map((response: HttpResponse<ICategorie[]>) => response.body)
            )
            .subscribe(
                (res: ICategorie[]) => {
                    this.categories = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                    this.categoriesFiltre = this.categories;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.action.id !== undefined) {
            this.subscribeToSaveResponse(this.actionService.update(this.action));
        } else {
            this.subscribeToSaveResponse(this.actionService.create(this.action));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IAction>>) {
        result.subscribe((res: HttpResponse<IAction>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackFonctionnaliteById(index: number, item: IFonctionnalite) {
        return item.id;
    }

    trackModuleById(index: number, item: IModule) {
        return item.id;
    }

    trackAppliById(index: number, item: IAppli) {
        return item.id;
    }

    trackCategorieById(index: number, item: ICategorie) {
        return item.id;
    }

    getCategorieAction(code: string) {
        switch (code) {
            case 'ADMIN':
                this.categories = this.categoriesFiltre.filter(categ => categ.libelle === 'ADMIN');
                break;

            case 'SITFAC':
                this.categories = this.categoriesFiltre.filter(categ => categ.libelle === 'PRESTATAIRE' || categ.libelle === 'DISTRICT');
                break;

            default:
                this.categories = this.categoriesFiltre.filter(
                    categ => categ.libelle !== 'ADMIN' && categ.libelle !== 'PRESTATAIRE' && categ.libelle !== 'DISTRICT'
                );
                break;
        }
    }
    getModuleAppli(id: number) {
        if (id !== null) {
            this.modulesAppli = this.modules.filter(module => module.appli.id === id);
            this.module = null;
            this.action.fonctionnalite = null;
            this.fonctionnalitesModule = null;
            this.action.categorie = null;
            this.getCategorieAction(this.appli.name);
        } else {
            // console.log(id);
            this.modulesAppli = null;
            this.module = null;
            this.action.fonctionnalite = null;
            this.fonctionnalitesModule = null;
            this.action.categorie = null;
        }
    }

    getFonctionnaliteModule(id: number) {
        if (id !== null) {
            this.fonctionnalitesModule = this.fonctionnalites.filter(fonctionnalite => fonctionnalite.module.id === id);
            this.action.fonctionnalite = null;
        } else {
            this.action.fonctionnalite = null;
            this.fonctionnalitesModule = null;
        }
    }
}
