import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ExclusionPrestation } from 'app/shared/model/exclusion-prestation.model';
import { ExclusionPrestationService } from './exclusion-prestation.service';
import { ExclusionPrestationComponent } from './exclusion-prestation.component';
import { ExclusionPrestationDetailComponent } from './exclusion-prestation-detail.component';
import { ExclusionPrestationUpdateComponent } from './exclusion-prestation-update.component';
import { ExclusionPrestationDeletePopupComponent } from './exclusion-prestation-delete-dialog.component';
import { IExclusionPrestation } from 'app/shared/model/exclusion-prestation.model';

@Injectable({ providedIn: 'root' })
export class ExclusionPrestationResolve implements Resolve<IExclusionPrestation> {
    constructor(private service: ExclusionPrestationService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IExclusionPrestation> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<ExclusionPrestation>) => response.ok),
                map((exclusionPrestation: HttpResponse<ExclusionPrestation>) => exclusionPrestation.body)
            );
        }
        return of(new ExclusionPrestation());
    }
}

export const exclusionPrestationRoute: Routes = [
    {
        path: '',
        component: ExclusionPrestationComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'ExclusionPrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: ExclusionPrestationDetailComponent,
        resolve: {
            exclusionPrestation: ExclusionPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ExclusionPrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: ExclusionPrestationUpdateComponent,
        resolve: {
            exclusionPrestation: ExclusionPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ExclusionPrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: ExclusionPrestationUpdateComponent,
        resolve: {
            exclusionPrestation: ExclusionPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ExclusionPrestations'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const exclusionPrestationPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: ExclusionPrestationDeletePopupComponent,
        resolve: {
            exclusionPrestation: ExclusionPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ExclusionPrestations'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
