import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Localite } from 'app/shared/model/localite.model';
import { LocaliteService } from './localite.service';
import { LocaliteComponent } from './localite.component';
import { LocaliteDetailComponent } from './localite-detail.component';
import { LocaliteUpdateComponent } from './localite-update.component';
import { LocaliteDeletePopupComponent } from './localite-delete-dialog.component';
import { ILocalite } from 'app/shared/model/localite.model';
import { RegionComponent } from './region.component';

@Injectable({ providedIn: 'root' })
export class LocaliteResolve implements Resolve<ILocalite> {
    constructor(private service: LocaliteService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ILocalite> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Localite>) => response.ok),
                map((localite: HttpResponse<Localite>) => localite.body)
            );
        }
        return of(new Localite());
    }
}

export const localiteRoute: Routes = [
    {
        path: 'region',
        component: RegionComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Localites'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'localite',
        component: LocaliteComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Localites'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'localite/:id/view',
        component: LocaliteDetailComponent,
        resolve: {
            localite: LocaliteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Localites'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'localite/new',
        component: LocaliteUpdateComponent,
        resolve: {
            localite: LocaliteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Localites'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'localite/:id/edit',
        component: LocaliteUpdateComponent,
        resolve: {
            localite: LocaliteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Localites'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const localitePopupRoute: Routes = [
    {
        path: 'localite/:id/delete',
        component: LocaliteDeletePopupComponent,
        resolve: {
            localite: LocaliteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Localites'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
