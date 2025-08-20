import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ServiceoffertPrestation } from 'app/shared/model/serviceoffert-prestation.model';
import { ServiceoffertPrestationService } from './serviceoffert-prestation.service';
import { ServiceoffertPrestationComponent } from './serviceoffert-prestation.component';
import { ServiceoffertPrestationDetailComponent } from './serviceoffert-prestation-detail.component';
import { ServiceoffertPrestationUpdateComponent } from './serviceoffert-prestation-update.component';
import { ServiceoffertPrestationDeletePopupComponent } from './serviceoffert-prestation-delete-dialog.component';
import { IServiceoffertPrestation } from 'app/shared/model/serviceoffert-prestation.model';

@Injectable({ providedIn: 'root' })
export class ServiceoffertPrestationResolve implements Resolve<IServiceoffertPrestation> {
    constructor(private service: ServiceoffertPrestationService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IServiceoffertPrestation> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<ServiceoffertPrestation>) => response.ok),
                map((serviceoffertPrestation: HttpResponse<ServiceoffertPrestation>) => serviceoffertPrestation.body)
            );
        }
        return of(new ServiceoffertPrestation());
    }
}

export const serviceoffertPrestationRoute: Routes = [
    {
        path: '',
        component: ServiceoffertPrestationComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'ServiceoffertPrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: ServiceoffertPrestationDetailComponent,
        resolve: {
            serviceoffertPrestation: ServiceoffertPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ServiceoffertPrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: ServiceoffertPrestationUpdateComponent,
        resolve: {
            serviceoffertPrestation: ServiceoffertPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ServiceoffertPrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: ServiceoffertPrestationUpdateComponent,
        resolve: {
            serviceoffertPrestation: ServiceoffertPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ServiceoffertPrestations'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const serviceoffertPrestationPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: ServiceoffertPrestationDeletePopupComponent,
        resolve: {
            serviceoffertPrestation: ServiceoffertPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ServiceoffertPrestations'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
