import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypePlanComptable } from 'app/shared/model/type-plan-comptable.model';
import { TypePlanComptableService } from './type-plan-comptable.service';
import { TypePlanComptableComponent } from './type-plan-comptable.component';
import { TypePlanComptableDetailComponent } from './type-plan-comptable-detail.component';
import { TypePlanComptableUpdateComponent } from './type-plan-comptable-update.component';
import { TypePlanComptableDeletePopupComponent } from './type-plan-comptable-delete-dialog.component';
import { ITypePlanComptable } from 'app/shared/model/type-plan-comptable.model';

@Injectable({ providedIn: 'root' })
export class TypePlanComptableResolve implements Resolve<ITypePlanComptable> {
    constructor(private service: TypePlanComptableService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypePlanComptable> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypePlanComptable>) => response.ok),
                map((typePlanComptable: HttpResponse<TypePlanComptable>) => typePlanComptable.body)
            );
        }
        return of(new TypePlanComptable());
    }
}

export const typePlanComptableRoute: Routes = [
    {
        path: 'type-plan-comptable',
        component: TypePlanComptableComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypePlanComptables'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-plan-comptable/:id/view',
        component: TypePlanComptableDetailComponent,
        resolve: {
            typePlanComptable: TypePlanComptableResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypePlanComptables'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-plan-comptable/new',
        component: TypePlanComptableUpdateComponent,
        resolve: {
            typePlanComptable: TypePlanComptableResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypePlanComptables'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-plan-comptable/:id/edit',
        component: TypePlanComptableUpdateComponent,
        resolve: {
            typePlanComptable: TypePlanComptableResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypePlanComptables'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typePlanComptablePopupRoute: Routes = [
    {
        path: 'type-plan-comptable/:id/delete',
        component: TypePlanComptableDeletePopupComponent,
        resolve: {
            typePlanComptable: TypePlanComptableResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypePlanComptables'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
