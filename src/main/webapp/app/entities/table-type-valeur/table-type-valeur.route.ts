import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TableTypeValeur } from 'app/shared/model/table-type-valeur.model';
import { TableTypeValeurService } from './table-type-valeur.service';
import { TableTypeValeurComponent } from './table-type-valeur.component';
import { TableTypeValeurDetailComponent } from './table-type-valeur-detail.component';
import { TableTypeValeurUpdateComponent } from './table-type-valeur-update.component';
import { TableTypeValeurDeletePopupComponent } from './table-type-valeur-delete-dialog.component';
import { ITableTypeValeur } from 'app/shared/model/table-type-valeur.model';

@Injectable({ providedIn: 'root' })
export class TableTypeValeurResolve implements Resolve<ITableTypeValeur> {
    constructor(private service: TableTypeValeurService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITableTypeValeur> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TableTypeValeur>) => response.ok),
                map((tableTypeValeur: HttpResponse<TableTypeValeur>) => tableTypeValeur.body)
            );
        }
        return of(new TableTypeValeur());
    }
}

export const tableTypeValeurRoute: Routes = [
    {
        path: 'table-type-valeur',
        component: TableTypeValeurComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TableTypeValeurs'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'table-type-valeur/:id/view',
        component: TableTypeValeurDetailComponent,
        resolve: {
            tableTypeValeur: TableTypeValeurResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TableTypeValeurs'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'table-type-valeur/new',
        component: TableTypeValeurUpdateComponent,
        resolve: {
            tableTypeValeur: TableTypeValeurResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TableTypeValeurs'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'table-type-valeur/:id/edit',
        component: TableTypeValeurUpdateComponent,
        resolve: {
            tableTypeValeur: TableTypeValeurResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TableTypeValeurs'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const tableTypeValeurPopupRoute: Routes = [
    {
        path: 'table-type-valeur/:id/delete',
        component: TableTypeValeurDeletePopupComponent,
        resolve: {
            tableTypeValeur: TableTypeValeurResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TableTypeValeurs'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
