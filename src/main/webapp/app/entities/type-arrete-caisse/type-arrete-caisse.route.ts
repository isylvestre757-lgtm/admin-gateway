import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypeArreteCaisse } from 'app/shared/model/type-arrete-caisse.model';
import { TypeArreteCaisseService } from './type-arrete-caisse.service';
import { TypeArreteCaisseComponent } from './type-arrete-caisse.component';
import { TypeArreteCaisseDetailComponent } from './type-arrete-caisse-detail.component';
import { TypeArreteCaisseUpdateComponent } from './type-arrete-caisse-update.component';
import { TypeArreteCaisseDeletePopupComponent } from './type-arrete-caisse-delete-dialog.component';
import { ITypeArreteCaisse } from 'app/shared/model/type-arrete-caisse.model';

@Injectable({ providedIn: 'root' })
export class TypeArreteCaisseResolve implements Resolve<ITypeArreteCaisse> {
    constructor(private service: TypeArreteCaisseService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypeArreteCaisse> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypeArreteCaisse>) => response.ok),
                map((typeArreteCaisse: HttpResponse<TypeArreteCaisse>) => typeArreteCaisse.body)
            );
        }
        return of(new TypeArreteCaisse());
    }
}

export const typeArreteCaisseRoute: Routes = [
    {
        path: 'type-arrete-caisse',
        component: TypeArreteCaisseComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypeArreteCaisses'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-arrete-caisse/:id/view',
        component: TypeArreteCaisseDetailComponent,
        resolve: {
            typeArreteCaisse: TypeArreteCaisseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeArreteCaisses'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-arrete-caisse/new',
        component: TypeArreteCaisseUpdateComponent,
        resolve: {
            typeArreteCaisse: TypeArreteCaisseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeArreteCaisses'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-arrete-caisse/:id/edit',
        component: TypeArreteCaisseUpdateComponent,
        resolve: {
            typeArreteCaisse: TypeArreteCaisseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeArreteCaisses'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typeArreteCaissePopupRoute: Routes = [
    {
        path: 'type-arrete-caisse/:id/delete',
        component: TypeArreteCaisseDeletePopupComponent,
        resolve: {
            typeArreteCaisse: TypeArreteCaisseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeArreteCaisses'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
