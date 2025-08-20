import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Parametrage } from 'app/shared/model/parametrage.model';
import { ParametrageService } from './parametrage.service';
import { ParametrageComponent } from './parametrage.component';
import { ParametrageDetailComponent } from './parametrage-detail.component';
import { ParametrageUpdateComponent } from './parametrage-update.component';
import { ParametrageDeletePopupComponent } from './parametrage-delete-dialog.component';
import { IParametrage } from 'app/shared/model/parametrage.model';

@Injectable({ providedIn: 'root' })
export class ParametrageResolve implements Resolve<IParametrage> {
    constructor(private service: ParametrageService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IParametrage> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Parametrage>) => response.ok),
                map((parametrage: HttpResponse<Parametrage>) => parametrage.body)
            );
        }
        return of(new Parametrage());
    }
}

export const parametrageRoute: Routes = [
    {
        path: '',
        component: ParametrageComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Parametrages'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: ParametrageDetailComponent,
        resolve: {
            parametrage: ParametrageResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Parametrages'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: ParametrageUpdateComponent,
        resolve: {
            parametrage: ParametrageResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Parametrages'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: ParametrageUpdateComponent,
        resolve: {
            parametrage: ParametrageResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Parametrages'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const parametragePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: ParametrageDeletePopupComponent,
        resolve: {
            parametrage: ParametrageResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Parametrages'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
