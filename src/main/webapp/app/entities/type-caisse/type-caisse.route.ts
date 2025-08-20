import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypeCaisse } from 'app/shared/model/type-caisse.model';
import { TypeCaisseService } from './type-caisse.service';
import { TypeCaisseComponent } from './type-caisse.component';
import { TypeCaisseDetailComponent } from './type-caisse-detail.component';
import { TypeCaisseUpdateComponent } from './type-caisse-update.component';
import { TypeCaisseDeletePopupComponent } from './type-caisse-delete-dialog.component';
import { ITypeCaisse } from 'app/shared/model/type-caisse.model';

@Injectable({ providedIn: 'root' })
export class TypeCaisseResolve implements Resolve<ITypeCaisse> {
    constructor(private service: TypeCaisseService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypeCaisse> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypeCaisse>) => response.ok),
                map((typeCaisse: HttpResponse<TypeCaisse>) => typeCaisse.body)
            );
        }
        return of(new TypeCaisse());
    }
}

export const typeCaisseRoute: Routes = [
    {
        path: 'type-caisse',
        component: TypeCaisseComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypeCaisses'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-caisse/:id/view',
        component: TypeCaisseDetailComponent,
        resolve: {
            typeCaisse: TypeCaisseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeCaisses'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-caisse/new',
        component: TypeCaisseUpdateComponent,
        resolve: {
            typeCaisse: TypeCaisseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeCaisses'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-caisse/:id/edit',
        component: TypeCaisseUpdateComponent,
        resolve: {
            typeCaisse: TypeCaisseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeCaisses'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typeCaissePopupRoute: Routes = [
    {
        path: 'type-caisse/:id/delete',
        component: TypeCaisseDeletePopupComponent,
        resolve: {
            typeCaisse: TypeCaisseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeCaisses'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
