import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypeMoyenPaiement } from 'app/shared/model/type-moyen-paiement.model';
import { TypeMoyenPaiementService } from './type-moyen-paiement.service';
import { TypeMoyenPaiementComponent } from './type-moyen-paiement.component';
import { TypeMoyenPaiementDetailComponent } from './type-moyen-paiement-detail.component';
import { TypeMoyenPaiementUpdateComponent } from './type-moyen-paiement-update.component';
import { TypeMoyenPaiementDeletePopupComponent } from './type-moyen-paiement-delete-dialog.component';
import { ITypeMoyenPaiement } from 'app/shared/model/type-moyen-paiement.model';

@Injectable({ providedIn: 'root' })
export class TypeMoyenPaiementResolve implements Resolve<ITypeMoyenPaiement> {
    constructor(private service: TypeMoyenPaiementService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypeMoyenPaiement> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypeMoyenPaiement>) => response.ok),
                map((typeMoyenPaiement: HttpResponse<TypeMoyenPaiement>) => typeMoyenPaiement.body)
            );
        }
        return of(new TypeMoyenPaiement());
    }
}

export const typeMoyenPaiementRoute: Routes = [
    {
        path: 'type-moyen-paiement',
        component: TypeMoyenPaiementComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypeMoyenPaiements'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-moyen-paiement/:id/view',
        component: TypeMoyenPaiementDetailComponent,
        resolve: {
            typeMoyenPaiement: TypeMoyenPaiementResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeMoyenPaiements'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-moyen-paiement/new',
        component: TypeMoyenPaiementUpdateComponent,
        resolve: {
            typeMoyenPaiement: TypeMoyenPaiementResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeMoyenPaiements'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-moyen-paiement/:id/edit',
        component: TypeMoyenPaiementUpdateComponent,
        resolve: {
            typeMoyenPaiement: TypeMoyenPaiementResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeMoyenPaiements'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typeMoyenPaiementPopupRoute: Routes = [
    {
        path: 'type-moyen-paiement/:id/delete',
        component: TypeMoyenPaiementDeletePopupComponent,
        resolve: {
            typeMoyenPaiement: TypeMoyenPaiementResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeMoyenPaiements'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
