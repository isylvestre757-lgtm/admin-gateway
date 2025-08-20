import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ExclusionMedicament } from 'app/shared/model/exclusion-medicament.model';
import { ExclusionMedicamentService } from './exclusion-medicament.service';
import { ExclusionMedicamentComponent } from './exclusion-medicament.component';
import { ExclusionMedicamentDetailComponent } from './exclusion-medicament-detail.component';
import { ExclusionMedicamentUpdateComponent } from './exclusion-medicament-update.component';
import { ExclusionMedicamentDeletePopupComponent } from './exclusion-medicament-delete-dialog.component';
import { IExclusionMedicament } from 'app/shared/model/exclusion-medicament.model';

@Injectable({ providedIn: 'root' })
export class ExclusionMedicamentResolve implements Resolve<IExclusionMedicament> {
    constructor(private service: ExclusionMedicamentService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IExclusionMedicament> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<ExclusionMedicament>) => response.ok),
                map((exclusionMedicament: HttpResponse<ExclusionMedicament>) => exclusionMedicament.body)
            );
        }
        return of(new ExclusionMedicament());
    }
}

export const exclusionMedicamentRoute: Routes = [
    {
        path: '',
        component: ExclusionMedicamentComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'ExclusionMedicaments'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: ExclusionMedicamentDetailComponent,
        resolve: {
            exclusionMedicament: ExclusionMedicamentResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ExclusionMedicaments'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: ExclusionMedicamentUpdateComponent,
        resolve: {
            exclusionMedicament: ExclusionMedicamentResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ExclusionMedicaments'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: ExclusionMedicamentUpdateComponent,
        resolve: {
            exclusionMedicament: ExclusionMedicamentResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ExclusionMedicaments'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const exclusionMedicamentPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: ExclusionMedicamentDeletePopupComponent,
        resolve: {
            exclusionMedicament: ExclusionMedicamentResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ExclusionMedicaments'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
