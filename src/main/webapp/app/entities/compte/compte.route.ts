import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Compte } from 'app/shared/model/compte.model';
import { CompteService } from './compte.service';
import { CompteComponent } from './compte.component';
import { CompteDetailComponent } from './compte-detail.component';
import { CompteUpdateComponent } from './compte-update.component';
import { CompteDeletePopupComponent } from './compte-delete-dialog.component';
import { ICompte } from 'app/shared/model/compte.model';
import { CompteUpdateAjoutComponent } from '.';
import { ITypePlanComptable, TypePlanComptable } from 'app/shared/model/type-plan-comptable.model';
import { TypePlanComptableService } from '../type-plan-comptable/type-plan-comptable.service';
import { CompteListComponent } from './compte-list.component';
import { CompteListTreeComponent } from './compte-list-tree.component';

@Injectable({ providedIn: 'root' })
export class CompteResolve implements Resolve<ICompte> {
    constructor(private service: CompteService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ICompte> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Compte>) => response.ok),
                map((compte: HttpResponse<Compte>) => compte.body)
            );
        }
        return of(new Compte());
    }
}

@Injectable({ providedIn: 'root' })
export class TypePlanComptableResolve implements Resolve<ITypePlanComptable> {
    constructor(private service: TypePlanComptableService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypePlanComptable> {
        const idTPC = route.params['idTPC'] ? route.params['idTPC'] : null;
        if (idTPC) {
            return this.service.find(idTPC).pipe(
                filter((response: HttpResponse<TypePlanComptable>) => response.ok),
                map((TypePlanComptable: HttpResponse<TypePlanComptable>) => TypePlanComptable.body)
            );
        }
        return of(new TypePlanComptable());
    }
}

export const compteRoute: Routes = [
    {
        path: 'compte',
        component: CompteComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Comptes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'compte/:id/view',
        component: CompteDetailComponent,
        resolve: {
            compte: CompteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Comptes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'compte/type-plan-comptable/:idTPC',
        component: CompteListComponent,
        resolve: {
            typePlanComptable: TypePlanComptableResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Comptes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'compte/new',
        component: CompteUpdateComponent,
        resolve: {
            compte: CompteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Comptes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'compte/ajout/type-plan-comptable/:idTPC',
        component: CompteUpdateAjoutComponent,
        resolve: {
            typeplancomptable: TypePlanComptableResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Comptes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'compte/:id/edit',
        component: CompteUpdateComponent,
        resolve: {
            compte: CompteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Comptes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'compte-tree/type-plan-comptable/:idTPC',
        component: CompteListTreeComponent,
        resolve: {
            typePlanComptable: TypePlanComptableResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Comptes'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const comptePopupRoute: Routes = [
    {
        path: 'compte/:id/delete',
        component: CompteDeletePopupComponent,
        resolve: {
            compte: CompteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Comptes'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
