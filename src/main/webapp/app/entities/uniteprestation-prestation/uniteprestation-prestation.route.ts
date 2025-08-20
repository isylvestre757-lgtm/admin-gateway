import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { UniteprestationPrestation } from 'app/shared/model/uniteprestation-prestation.model';
import { UniteprestationPrestationService } from './uniteprestation-prestation.service';
import { UniteprestationPrestationDetailComponent } from './uniteprestation-prestation-detail.component';
import { UniteprestationPrestationUpdateComponent } from './uniteprestation-prestation-update.component';
import { UniteprestationPrestationDeletePopupComponent } from './uniteprestation-prestation-delete-dialog.component';
import { IUniteprestationPrestation } from 'app/shared/model/uniteprestation-prestation.model';

@Injectable({ providedIn: 'root' })
export class UniteprestationPrestationResolve implements Resolve<IUniteprestationPrestation> {
    constructor(private service: UniteprestationPrestationService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IUniteprestationPrestation> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<UniteprestationPrestation>) => response.ok),
                map((uniteprestationPrestation: HttpResponse<UniteprestationPrestation>) => uniteprestationPrestation.body)
            );
        }
        return of(new UniteprestationPrestation());
    }
}

export const uniteprestationPrestationRoute: Routes = [
    {
        path: ':id/view',
        component: UniteprestationPrestationDetailComponent,
        resolve: {
            uniteprestationPrestation: UniteprestationPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'UniteprestationPrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: UniteprestationPrestationUpdateComponent,
        resolve: {
            uniteprestationPrestation: UniteprestationPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'UniteprestationPrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: UniteprestationPrestationUpdateComponent,
        resolve: {
            uniteprestationPrestation: UniteprestationPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'UniteprestationPrestations'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const uniteprestationPrestationPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: UniteprestationPrestationDeletePopupComponent,
        resolve: {
            uniteprestationPrestation: UniteprestationPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'UniteprestationPrestations'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
