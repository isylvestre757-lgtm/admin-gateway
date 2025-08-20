import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { PointFacturation } from 'app/shared/model/point-facturation.model';
import { PointFacturationService } from './point-facturation.service';
import { PointFacturationComponent } from './point-facturation.component';
import { PointFacturationDetailComponent } from './point-facturation-detail.component';
import { PointFacturationUpdateComponent } from './point-facturation-update.component';
import { PointFacturationDeletePopupComponent } from './point-facturation-delete-dialog.component';
import { IPointFacturation } from 'app/shared/model/point-facturation.model';

@Injectable({ providedIn: 'root' })
export class PointFacturationResolve implements Resolve<IPointFacturation> {
    constructor(private service: PointFacturationService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IPointFacturation> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<PointFacturation>) => response.ok),
                map((pointFacturation: HttpResponse<PointFacturation>) => pointFacturation.body)
            );
        }
        return of(new PointFacturation());
    }
}

export const pointFacturationRoute: Routes = [
    {
        path: 'point-facturation',
        component: PointFacturationComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'PointFacturations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'point-facturation/:id/view',
        component: PointFacturationDetailComponent,
        resolve: {
            pointFacturation: PointFacturationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PointFacturations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'point-facturation/new',
        component: PointFacturationUpdateComponent,
        resolve: {
            pointFacturation: PointFacturationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PointFacturations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'point-facturation/:id/edit',
        component: PointFacturationUpdateComponent,
        resolve: {
            pointFacturation: PointFacturationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PointFacturations'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const pointFacturationPopupRoute: Routes = [
    {
        path: 'point-facturation/:id/delete',
        component: PointFacturationDeletePopupComponent,
        resolve: {
            pointFacturation: PointFacturationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PointFacturations'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
