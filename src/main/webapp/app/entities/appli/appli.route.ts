import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Appli } from 'app/shared/model/appli.model';
import { AppliService } from './appli.service';
import { AppliComponent } from './appli.component';
import { AppliDetailComponent } from './appli-detail.component';
import { AppliUpdateComponent } from './appli-update.component';
import { AppliDeletePopupComponent } from './appli-delete-dialog.component';
import { IAppli } from 'app/shared/model/appli.model';

@Injectable({ providedIn: 'root' })
export class AppliResolve implements Resolve<IAppli> {
    constructor(private service: AppliService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<Appli> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Appli>) => response.ok),
                map((appli: HttpResponse<Appli>) => appli.body)
            );
        }
        return of(new Appli());
    }
}

export const appliRoute: Routes = [
    {
        path: 'appli',
        component: AppliComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Applis'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'appli/:id/view',
        component: AppliDetailComponent,
        resolve: {
            appli: AppliResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Applis'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'appli/new',
        component: AppliUpdateComponent,
        resolve: {
            appli: AppliResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Applis'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'appli/:id/edit',
        component: AppliUpdateComponent,
        resolve: {
            appli: AppliResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Applis'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const appliPopupRoute: Routes = [
    {
        path: 'appli/:id/delete',
        component: AppliDeletePopupComponent,
        resolve: {
            appli: AppliResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Applis'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
