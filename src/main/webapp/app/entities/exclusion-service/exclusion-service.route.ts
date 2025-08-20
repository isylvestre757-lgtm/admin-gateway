import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ExclusionService } from 'app/shared/model/exclusion-service.model';
import { ExclusionServiceService } from './exclusion-service.service';
import { ExclusionServiceComponent } from './exclusion-service.component';
import { ExclusionServiceDetailComponent } from './exclusion-service-detail.component';
import { ExclusionServiceUpdateComponent } from './exclusion-service-update.component';
import { ExclusionServiceDeletePopupComponent } from './exclusion-service-delete-dialog.component';
import { IExclusionService } from 'app/shared/model/exclusion-service.model';

@Injectable({ providedIn: 'root' })
export class ExclusionServiceResolve implements Resolve<IExclusionService> {
    constructor(private service: ExclusionServiceService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IExclusionService> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<ExclusionService>) => response.ok),
                map((exclusionService: HttpResponse<ExclusionService>) => exclusionService.body)
            );
        }
        return of(new ExclusionService());
    }
}

export const exclusionServiceRoute: Routes = [
    {
        path: '',
        component: ExclusionServiceComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'ExclusionServices'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: ExclusionServiceDetailComponent,
        resolve: {
            exclusionService: ExclusionServiceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ExclusionServices'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: ExclusionServiceUpdateComponent,
        resolve: {
            exclusionService: ExclusionServiceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ExclusionServices'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: ExclusionServiceUpdateComponent,
        resolve: {
            exclusionService: ExclusionServiceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ExclusionServices'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const exclusionServicePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: ExclusionServiceDeletePopupComponent,
        resolve: {
            exclusionService: ExclusionServiceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ExclusionServices'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
