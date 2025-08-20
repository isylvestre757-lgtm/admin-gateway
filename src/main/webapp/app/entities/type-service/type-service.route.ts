import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypeService } from 'app/shared/model/type-service.model';
import { TypeServiceService } from './type-service.service';
import { TypeServiceComponent } from './type-service.component';
import { TypeServiceDetailComponent } from './type-service-detail.component';
import { TypeServiceUpdateComponent } from './type-service-update.component';
import { TypeServiceDeletePopupComponent } from './type-service-delete-dialog.component';
import { ITypeService } from 'app/shared/model/type-service.model';

@Injectable({ providedIn: 'root' })
export class TypeServiceResolve implements Resolve<ITypeService> {
    constructor(private service: TypeServiceService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypeService> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypeService>) => response.ok),
                map((typeService: HttpResponse<TypeService>) => typeService.body)
            );
        }
        return of(new TypeService());
    }
}

export const typeServiceRoute: Routes = [
    {
        path: 'type-service',
        component: TypeServiceComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypeServices'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-service/:id/view',
        component: TypeServiceDetailComponent,
        resolve: {
            typeService: TypeServiceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeServices'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-service/new',
        component: TypeServiceUpdateComponent,
        resolve: {
            typeService: TypeServiceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeServices'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-service/:id/edit',
        component: TypeServiceUpdateComponent,
        resolve: {
            typeService: TypeServiceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeServices'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typeServicePopupRoute: Routes = [
    {
        path: 'type-service/:id/delete',
        component: TypeServiceDeletePopupComponent,
        resolve: {
            typeService: TypeServiceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeServices'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
