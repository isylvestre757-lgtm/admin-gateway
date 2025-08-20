import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TableValeur } from 'app/shared/model/table-valeur.model';
import { TableValeurService } from './table-valeur.service';
import { TableValeurComponent } from './table-valeur.component';
import { TableValeurDetailComponent } from './table-valeur-detail.component';
import { TableValeurUpdateComponent } from './table-valeur-update.component';
import { TableValeurDeletePopupComponent } from './table-valeur-delete-dialog.component';
import { ITableValeur } from 'app/shared/model/table-valeur.model';

@Injectable({ providedIn: 'root' })
export class TableValeurResolve implements Resolve<ITableValeur> {
    constructor(private service: TableValeurService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITableValeur> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TableValeur>) => response.ok),
                map((tableValeur: HttpResponse<TableValeur>) => tableValeur.body)
            );
        }
        return of(new TableValeur());
    }
}

export const tableValeurRoute: Routes = [
    {
        path: 'table-valeur',
        component: TableValeurComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TableValeurs'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'table-valeur/:id/view',
        component: TableValeurDetailComponent,
        resolve: {
            tableValeur: TableValeurResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TableValeurs'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'table-valeur/new',
        component: TableValeurUpdateComponent,
        resolve: {
            tableValeur: TableValeurResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TableValeurs'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'table-valeur/:id/edit',
        component: TableValeurUpdateComponent,
        resolve: {
            tableValeur: TableValeurResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TableValeurs'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const tableValeurPopupRoute: Routes = [
    {
        path: 'table-valeur/:id/delete',
        component: TableValeurDeletePopupComponent,
        resolve: {
            tableValeur: TableValeurResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TableValeurs'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
