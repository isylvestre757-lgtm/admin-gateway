import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ServiceOffert } from 'app/shared/model/service-offert.model';
import { ServiceOffertService } from './service-offert.service';
import { ServiceOffertComponent } from './service-offert.component';
import { ServiceOffertDetailComponent } from './service-offert-detail.component';
import { ServiceOffertUpdateComponent } from './service-offert-update.component';
import { ServiceOffertDeletePopupComponent } from './service-offert-delete-dialog.component';
import { IServiceOffert } from 'app/shared/model/service-offert.model';

@Injectable({ providedIn: 'root' })
export class ServiceOffertResolve implements Resolve<IServiceOffert> {
    constructor(private service: ServiceOffertService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IServiceOffert> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<ServiceOffert>) => response.ok),
                map((serviceOffert: HttpResponse<ServiceOffert>) => serviceOffert.body)
            );
        }
        return of(new ServiceOffert());
    }
}

export const serviceOffertRoute: Routes = [
    {
        path: 'service-offert',
        component: ServiceOffertComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'ServiceOfferts'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'service-offert/:id/view',
        component: ServiceOffertDetailComponent,
        resolve: {
            serviceOffert: ServiceOffertResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ServiceOfferts'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'service-offert/new',
        component: ServiceOffertUpdateComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams,
            serviceOffert: ServiceOffertResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ServiceOfferts'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'service-offert/:id/edit',
        component: ServiceOffertUpdateComponent,
        resolve: {
            serviceOffert: ServiceOffertResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ServiceOfferts'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const serviceOffertPopupRoute: Routes = [
    {
        path: 'service-offert/:id/delete',
        component: ServiceOffertDeletePopupComponent,
        resolve: {
            serviceOffert: ServiceOffertResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ServiceOfferts'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
