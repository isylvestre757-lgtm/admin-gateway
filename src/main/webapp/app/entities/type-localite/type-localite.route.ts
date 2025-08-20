import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypeLocalite } from 'app/shared/model/type-localite.model';
import { TypeLocaliteService } from './type-localite.service';
import { TypeLocaliteComponent } from './type-localite.component';
import { TypeLocaliteDetailComponent } from './type-localite-detail.component';
import { TypeLocaliteUpdateComponent } from './type-localite-update.component';
import { TypeLocaliteDeletePopupComponent } from './type-localite-delete-dialog.component';
import { ITypeLocalite } from 'app/shared/model/type-localite.model';

@Injectable({ providedIn: 'root' })
export class TypeLocaliteResolve implements Resolve<ITypeLocalite> {
    constructor(private service: TypeLocaliteService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypeLocalite> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypeLocalite>) => response.ok),
                map((typeLocalite: HttpResponse<TypeLocalite>) => typeLocalite.body)
            );
        }
        return of(new TypeLocalite());
    }
}

export const typeLocaliteRoute: Routes = [
    {
        path: '',
        component: TypeLocaliteComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypeLocalites'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: TypeLocaliteDetailComponent,
        resolve: {
            typeLocalite: TypeLocaliteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeLocalites'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: TypeLocaliteUpdateComponent,
        resolve: {
            typeLocalite: TypeLocaliteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeLocalites'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: TypeLocaliteUpdateComponent,
        resolve: {
            typeLocalite: TypeLocaliteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeLocalites'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typeLocalitePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: TypeLocaliteDeletePopupComponent,
        resolve: {
            typeLocalite: TypeLocaliteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeLocalites'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
