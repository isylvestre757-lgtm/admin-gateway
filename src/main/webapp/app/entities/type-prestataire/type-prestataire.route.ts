import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypePrestataire } from 'app/shared/model/type-prestataire.model';
import { TypePrestataireService } from './type-prestataire.service';
import { TypePrestataireComponent } from './type-prestataire.component';
import { TypePrestataireDetailComponent } from './type-prestataire-detail.component';
import { TypePrestataireUpdateComponent } from './type-prestataire-update.component';
import { TypePrestataireDeletePopupComponent } from './type-prestataire-delete-dialog.component';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';

@Injectable({ providedIn: 'root' })
export class TypePrestataireResolve implements Resolve<ITypePrestataire> {
    constructor(private service: TypePrestataireService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypePrestataire> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypePrestataire>) => response.ok),
                map((typePrestataire: HttpResponse<TypePrestataire>) => typePrestataire.body)
            );
        }
        return of(new TypePrestataire());
    }
}

export const typePrestataireRoute: Routes = [
    {
        path: 'type-prestataire',
        component: TypePrestataireComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypePrestataires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-prestataire/:id/view',
        component: TypePrestataireDetailComponent,
        resolve: {
            typePrestataire: TypePrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypePrestataires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-prestataire/new',
        component: TypePrestataireUpdateComponent,
        resolve: {
            typePrestataire: TypePrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypePrestataires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-prestataire/:id/edit',
        component: TypePrestataireUpdateComponent,
        resolve: {
            typePrestataire: TypePrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypePrestataires'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typePrestatairePopupRoute: Routes = [
    {
        path: 'type-prestataire/:id/delete',
        component: TypePrestataireDeletePopupComponent,
        resolve: {
            typePrestataire: TypePrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypePrestataires'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
