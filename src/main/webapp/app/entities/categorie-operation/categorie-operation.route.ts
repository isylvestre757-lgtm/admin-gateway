import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { CategorieOperation } from 'app/shared/model/categorie-operation.model';
import { CategorieOperationService } from './categorie-operation.service';
import { CategorieOperationComponent } from './categorie-operation.component';
import { CategorieOperationDetailComponent } from './categorie-operation-detail.component';
import { CategorieOperationUpdateComponent } from './categorie-operation-update.component';
import { CategorieOperationDeletePopupComponent } from './categorie-operation-delete-dialog.component';
import { ICategorieOperation } from 'app/shared/model/categorie-operation.model';

@Injectable({ providedIn: 'root' })
export class CategorieOperationResolve implements Resolve<ICategorieOperation> {
    constructor(private service: CategorieOperationService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ICategorieOperation> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<CategorieOperation>) => response.ok),
                map((categorieOperation: HttpResponse<CategorieOperation>) => categorieOperation.body)
            );
        }
        return of(new CategorieOperation());
    }
}

export const categorieOperationRoute: Routes = [
    {
        path: 'categorie-operation',
        component: CategorieOperationComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'CategorieOperations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'categorie-operation/:id/view',
        component: CategorieOperationDetailComponent,
        resolve: {
            categorieOperation: CategorieOperationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CategorieOperations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'categorie-operation/new',
        component: CategorieOperationUpdateComponent,
        resolve: {
            categorieOperation: CategorieOperationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CategorieOperations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'categorie-operation/:id/edit',
        component: CategorieOperationUpdateComponent,
        resolve: {
            categorieOperation: CategorieOperationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CategorieOperations'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const categorieOperationPopupRoute: Routes = [
    {
        path: 'categorie-operation/:id/delete',
        component: CategorieOperationDeletePopupComponent,
        resolve: {
            categorieOperation: CategorieOperationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CategorieOperations'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
