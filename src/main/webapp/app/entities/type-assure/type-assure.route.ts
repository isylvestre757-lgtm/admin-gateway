import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypeAssure } from 'app/shared/model/type-assure.model';
import { TypeAssureService } from './type-assure.service';
import { TypeAssureComponent } from './type-assure.component';
import { TypeAssureDetailComponent } from './type-assure-detail.component';
import { TypeAssureUpdateComponent } from './type-assure-update.component';
import { TypeAssureDeletePopupComponent } from './type-assure-delete-dialog.component';
import { ITypeAssure } from 'app/shared/model/type-assure.model';

@Injectable({ providedIn: 'root' })
export class TypeAssureResolve implements Resolve<ITypeAssure> {
    constructor(private service: TypeAssureService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypeAssure> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypeAssure>) => response.ok),
                map((typeAssure: HttpResponse<TypeAssure>) => typeAssure.body)
            );
        }
        return of(new TypeAssure());
    }
}

export const typeAssureRoute: Routes = [
    {
        path: 'type-assure',
        component: TypeAssureComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypeAssures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-assure/:id/view',
        component: TypeAssureDetailComponent,
        resolve: {
            typeAssure: TypeAssureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeAssures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-assure/new',
        component: TypeAssureUpdateComponent,
        resolve: {
            typeAssure: TypeAssureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeAssures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-assure/:id/edit',
        component: TypeAssureUpdateComponent,
        resolve: {
            typeAssure: TypeAssureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeAssures'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typeAssurePopupRoute: Routes = [
    {
        path: 'type-assure/:id/delete',
        component: TypeAssureDeletePopupComponent,
        resolve: {
            typeAssure: TypeAssureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeAssures'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
