import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypeBeneficiaire } from 'app/shared/model/type-beneficiaire.model';
import { TypeBeneficiaireService } from './type-beneficiaire.service';
import { TypeBeneficiaireComponent } from './type-beneficiaire.component';
import { TypeBeneficiaireDetailComponent } from './type-beneficiaire-detail.component';
import { TypeBeneficiaireUpdateComponent } from './type-beneficiaire-update.component';
import { TypeBeneficiaireDeletePopupComponent } from './type-beneficiaire-delete-dialog.component';
import { ITypeBeneficiaire } from 'app/shared/model/type-beneficiaire.model';

@Injectable({ providedIn: 'root' })
export class TypeBeneficiaireResolve implements Resolve<ITypeBeneficiaire> {
    constructor(private service: TypeBeneficiaireService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<TypeBeneficiaire> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypeBeneficiaire>) => response.ok),
                map((typeBeneficiaire: HttpResponse<TypeBeneficiaire>) => typeBeneficiaire.body)
            );
        }
        return of(new TypeBeneficiaire());
    }
}

export const typeBeneficiaireRoute: Routes = [
    {
        path: 'type-beneficiaire',
        component: TypeBeneficiaireComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypeBeneficiaires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-beneficiaire/:id/view',
        component: TypeBeneficiaireDetailComponent,
        resolve: {
            typeBeneficiaire: TypeBeneficiaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeBeneficiaires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-beneficiaire/new',
        component: TypeBeneficiaireUpdateComponent,
        resolve: {
            typeBeneficiaire: TypeBeneficiaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeBeneficiaires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-beneficiaire/:id/edit',
        component: TypeBeneficiaireUpdateComponent,
        resolve: {
            typeBeneficiaire: TypeBeneficiaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeBeneficiaires'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typeBeneficiairePopupRoute: Routes = [
    {
        path: 'type-beneficiaire/:id/delete',
        component: TypeBeneficiaireDeletePopupComponent,
        resolve: {
            typeBeneficiaire: TypeBeneficiaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeBeneficiaires'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
