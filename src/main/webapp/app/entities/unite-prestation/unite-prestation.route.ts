import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { UnitePrestation } from 'app/shared/model/unite-prestation.model';
import { UnitePrestationService } from './unite-prestation.service';
import { UnitePrestationComponent } from './unite-prestation.component';
import { UnitePrestationDetailComponent } from './unite-prestation-detail.component';
import { UnitePrestationUpdateComponent } from './unite-prestation-update.component';
import { UnitePrestationDeletePopupComponent } from './unite-prestation-delete-dialog.component';
import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';

@Injectable({ providedIn: 'root' })
export class UnitePrestationResolve implements Resolve<IUnitePrestation> {
    constructor(private service: UnitePrestationService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IUnitePrestation> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<UnitePrestation>) => response.ok),
                map((unitePrestation: HttpResponse<UnitePrestation>) => unitePrestation.body)
            );
        }
        return of(new UnitePrestation());
    }
}

export const unitePrestationRoute: Routes = [
    {
        path: 'unite-prestation',
        component: UnitePrestationComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'UnitePrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'unite-prestation/:id/view',
        component: UnitePrestationDetailComponent,
        resolve: {
            unitePrestation: UnitePrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'UnitePrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'unite-prestation/new',
        component: UnitePrestationUpdateComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams,
            unitePrestation: UnitePrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'UnitePrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'unite-prestation/:id/edit',
        component: UnitePrestationUpdateComponent,
        resolve: {
            unitePrestation: UnitePrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'UnitePrestations'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const unitePrestationPopupRoute: Routes = [
    {
        path: 'unite-prestation/:id/delete',
        component: UnitePrestationDeletePopupComponent,
        resolve: {
            unitePrestation: UnitePrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'UnitePrestations'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
