import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypeCompte } from 'app/shared/model/type-compte.model';
import { TypeCompteService } from './type-compte.service';
import { TypeCompteComponent } from './type-compte.component';
import { TypeCompteDetailComponent } from './type-compte-detail.component';
import { TypeCompteUpdateComponent } from './type-compte-update.component';
import { TypeCompteDeletePopupComponent } from './type-compte-delete-dialog.component';
import { ITypeCompte } from 'app/shared/model/type-compte.model';

@Injectable({ providedIn: 'root' })
export class TypeCompteResolve implements Resolve<ITypeCompte> {
    constructor(private service: TypeCompteService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypeCompte> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypeCompte>) => response.ok),
                map((typeCompte: HttpResponse<TypeCompte>) => typeCompte.body)
            );
        }
        return of(new TypeCompte());
    }
}

export const typeCompteRoute: Routes = [
    {
        path: 'type-compte',
        component: TypeCompteComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypeComptes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-compte/:id/view',
        component: TypeCompteDetailComponent,
        resolve: {
            typeCompte: TypeCompteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeComptes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-compte/new',
        component: TypeCompteUpdateComponent,
        resolve: {
            typeCompte: TypeCompteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeComptes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-compte/:id/edit',
        component: TypeCompteUpdateComponent,
        resolve: {
            typeCompte: TypeCompteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeComptes'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typeComptePopupRoute: Routes = [
    {
        path: 'type-compte/:id/delete',
        component: TypeCompteDeletePopupComponent,
        resolve: {
            typeCompte: TypeCompteResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeComptes'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
