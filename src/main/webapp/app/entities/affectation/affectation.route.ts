import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Affectation } from 'app/shared/model/affectation.model';
import { AffectationService } from './affectation.service';
import { AffectationComponent } from './affectation.component';
import { AffectationDetailComponent } from './affectation-detail.component';
import { AffectationUpdateComponent } from './affectation-update.component';
import { AffectationDeletePopupComponent } from './affectation-delete-dialog.component';
import { IAffectation } from 'app/shared/model/affectation.model';

@Injectable({ providedIn: 'root' })
export class AffectationResolve implements Resolve<IAffectation> {
    constructor(private service: AffectationService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IAffectation> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Affectation>) => response.ok),
                map((affectation: HttpResponse<Affectation>) => affectation.body)
            );
        }
        return of(new Affectation());
    }
}

export const affectationRoute: Routes = [
    {
        path: '',
        component: AffectationComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Affectations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: AffectationDetailComponent,
        resolve: {
            affectation: AffectationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Affectations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: AffectationUpdateComponent,
        resolve: {
            affectation: AffectationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Affectations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: AffectationUpdateComponent,
        resolve: {
            affectation: AffectationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Affectations'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const affectationPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: AffectationDeletePopupComponent,
        resolve: {
            affectation: AffectationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Affectations'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
