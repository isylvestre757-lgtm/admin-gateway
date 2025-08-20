import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ServiceoffertMedicament } from 'app/shared/model/serviceoffert-medicament.model';
import { ServiceoffertMedicamentService } from './serviceoffert-medicament.service';
import { ServiceoffertMedicamentComponent } from './serviceoffert-medicament.component';
import { ServiceoffertMedicamentDetailComponent } from './serviceoffert-medicament-detail.component';
import { ServiceoffertMedicamentUpdateComponent } from './serviceoffert-medicament-update.component';
import { ServiceoffertMedicamentDeletePopupComponent } from './serviceoffert-medicament-delete-dialog.component';
import { IServiceoffertMedicament } from 'app/shared/model/serviceoffert-medicament.model';

@Injectable({ providedIn: 'root' })
export class ServiceoffertMedicamentResolve implements Resolve<IServiceoffertMedicament> {
    constructor(private service: ServiceoffertMedicamentService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IServiceoffertMedicament> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<ServiceoffertMedicament>) => response.ok),
                map((serviceoffertMedicament: HttpResponse<ServiceoffertMedicament>) => serviceoffertMedicament.body)
            );
        }
        return of(new ServiceoffertMedicament());
    }
}

export const serviceoffertMedicamentRoute: Routes = [
    {
        path: 'serviceoffert-medicament',
        component: ServiceoffertMedicamentComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'ServiceoffertMedicaments'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'serviceoffert-medicament/:id/view',
        component: ServiceoffertMedicamentDetailComponent,
        resolve: {
            serviceoffertMedicament: ServiceoffertMedicamentResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ServiceoffertMedicaments'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'serviceoffert-medicament/new',
        component: ServiceoffertMedicamentUpdateComponent,
        resolve: {
            serviceoffertMedicament: ServiceoffertMedicamentResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ServiceoffertMedicaments'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'serviceoffert-medicament/:id/edit',
        component: ServiceoffertMedicamentUpdateComponent,
        resolve: {
            serviceoffertMedicament: ServiceoffertMedicamentResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ServiceoffertMedicaments'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const serviceoffertMedicamentPopupRoute: Routes = [
    {
        path: 'serviceoffert-medicament/:id/delete',
        component: ServiceoffertMedicamentDeletePopupComponent,
        resolve: {
            serviceoffertMedicament: ServiceoffertMedicamentResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ServiceoffertMedicaments'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
