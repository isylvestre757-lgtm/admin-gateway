import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypeBilletage } from 'app/shared/model/type-billetage.model';
import { TypeBilletageService } from './type-billetage.service';
import { TypeBilletageComponent } from './type-billetage.component';
import { TypeBilletageDetailComponent } from './type-billetage-detail.component';
import { TypeBilletageUpdateComponent } from './type-billetage-update.component';
import { TypeBilletageDeletePopupComponent } from './type-billetage-delete-dialog.component';
import { ITypeBilletage } from 'app/shared/model/type-billetage.model';

@Injectable({ providedIn: 'root' })
export class TypeBilletageResolve implements Resolve<ITypeBilletage> {
    constructor(private service: TypeBilletageService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypeBilletage> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypeBilletage>) => response.ok),
                map((typeBilletage: HttpResponse<TypeBilletage>) => typeBilletage.body)
            );
        }
        return of(new TypeBilletage());
    }
}

export const typeBilletageRoute: Routes = [
    {
        path: 'type-billetage',
        component: TypeBilletageComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypeBilletages'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-billetage/:id/view',
        component: TypeBilletageDetailComponent,
        resolve: {
            typeBilletage: TypeBilletageResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeBilletages'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-billetage/new',
        component: TypeBilletageUpdateComponent,
        resolve: {
            typeBilletage: TypeBilletageResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeBilletages'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-billetage/:id/edit',
        component: TypeBilletageUpdateComponent,
        resolve: {
            typeBilletage: TypeBilletageResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeBilletages'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typeBilletagePopupRoute: Routes = [
    {
        path: 'type-billetage/:id/delete',
        component: TypeBilletageDeletePopupComponent,
        resolve: {
            typeBilletage: TypeBilletageResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeBilletages'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
