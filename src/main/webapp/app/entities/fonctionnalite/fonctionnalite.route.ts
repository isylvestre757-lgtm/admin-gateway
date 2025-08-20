import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Fonctionnalite } from 'app/shared/model/fonctionnalite.model';
import { FonctionnaliteService } from './fonctionnalite.service';
import { FonctionnaliteComponent } from './fonctionnalite.component';
import { FonctionnaliteDetailComponent } from './fonctionnalite-detail.component';
import { FonctionnaliteUpdateComponent } from './fonctionnalite-update.component';
import { FonctionnaliteDeletePopupComponent } from './fonctionnalite-delete-dialog.component';
import { IFonctionnalite } from 'app/shared/model/fonctionnalite.model';

@Injectable({ providedIn: 'root' })
export class FonctionnaliteResolve implements Resolve<IFonctionnalite> {
    constructor(private service: FonctionnaliteService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<Fonctionnalite> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Fonctionnalite>) => response.ok),
                map((fonctionnalite: HttpResponse<Fonctionnalite>) => fonctionnalite.body)
            );
        }
        return of(new Fonctionnalite());
    }
}

export const fonctionnaliteRoute: Routes = [
    {
        path: 'fonctionnalite',
        component: FonctionnaliteComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Fonctionnalites'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'fonctionnalite/:id/view',
        component: FonctionnaliteDetailComponent,
        resolve: {
            fonctionnalite: FonctionnaliteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Fonctionnalites'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'fonctionnalite/new',
        component: FonctionnaliteUpdateComponent,
        resolve: {
            fonctionnalite: FonctionnaliteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Fonctionnalites'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'fonctionnalite/:id/edit',
        component: FonctionnaliteUpdateComponent,
        resolve: {
            fonctionnalite: FonctionnaliteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Fonctionnalites'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const fonctionnalitePopupRoute: Routes = [
    {
        path: 'fonctionnalite/:id/delete',
        component: FonctionnaliteDeletePopupComponent,
        resolve: {
            fonctionnalite: FonctionnaliteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Fonctionnalites'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
