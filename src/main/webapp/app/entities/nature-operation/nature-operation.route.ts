import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { NatureOperation } from 'app/shared/model/nature-operation.model';
import { NatureOperationService } from './nature-operation.service';
import { NatureOperationComponent } from './nature-operation.component';
import { NatureOperationDetailComponent } from './nature-operation-detail.component';
import { NatureOperationUpdateComponent } from './nature-operation-update.component';
import { NatureOperationDeletePopupComponent } from './nature-operation-delete-dialog.component';
import { INatureOperation } from 'app/shared/model/nature-operation.model';

@Injectable({ providedIn: 'root' })
export class NatureOperationResolve implements Resolve<INatureOperation> {
    constructor(private service: NatureOperationService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<INatureOperation> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<NatureOperation>) => response.ok),
                map((natureOperation: HttpResponse<NatureOperation>) => natureOperation.body)
            );
        }
        return of(new NatureOperation());
    }
}

export const natureOperationRoute: Routes = [
    {
        path: 'nature-operation',
        component: NatureOperationComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'NatureOperations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'nature-operation/:id/view',
        component: NatureOperationDetailComponent,
        resolve: {
            natureOperation: NatureOperationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'NatureOperations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'nature-operation/new',
        component: NatureOperationUpdateComponent,
        resolve: {
            natureOperation: NatureOperationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'NatureOperations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'nature-operation/:id/edit',
        component: NatureOperationUpdateComponent,
        resolve: {
            natureOperation: NatureOperationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'NatureOperations'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const natureOperationPopupRoute: Routes = [
    {
        path: 'nature-operation/:id/delete',
        component: NatureOperationDeletePopupComponent,
        resolve: {
            natureOperation: NatureOperationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'NatureOperations'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
