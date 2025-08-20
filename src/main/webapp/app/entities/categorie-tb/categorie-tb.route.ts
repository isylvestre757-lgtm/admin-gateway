import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';

import { ICategorie } from 'app/shared/model/categorie.model';
import { CategorieTB } from 'app/shared/model/categorie-tb.model';
import { CategorieTBService } from './categorie-tb.service';
import { CategorieTBComponent } from './categorie-tb.component';
import { CategorieTBDetailComponent } from './categorie-tb-detail.component';
import { CategorieTBUpdateComponent } from './categorie-tb-update.component';
import { CategorieTBDeletePopupComponent } from './categorie-tb-delete-dialog.component';

@Injectable({ providedIn: 'root' })
export class CategorieTBResolve implements Resolve<ICategorie> {
    constructor(private service: CategorieTBService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ICategorie> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<CategorieTB>) => response.ok),
                map((categorie: HttpResponse<CategorieTB>) => categorie.body)
            );
        }
        return of(new CategorieTB());
    }
}

export const CategorieTBRoute: Routes = [
    {
        path: 'Categorie-tb',
        component: CategorieTBComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Categories Produits'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'Categorie-tb/:id/view',
        component: CategorieTBDetailComponent,
        resolve: {
            categorie: CategorieTBResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Categories Produits'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'Categorie-tb/new',
        component: CategorieTBUpdateComponent,
        resolve: {
            categorie: CategorieTBResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Categories Produits'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'Categorie-tb/:id/edit',
        component: CategorieTBUpdateComponent,
        resolve: {
            categorie: CategorieTBResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Categories Produits'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const CategorieTBPopupRoute: Routes = [
    {
        path: 'Categorie-tb/:id/delete',
        component: CategorieTBDeletePopupComponent,
        resolve: {
            categorie: CategorieTBResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Categories Type Benef'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
