import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ParametrageStructure } from 'app/shared/model/parametrage-structure.model';
import { ParametrageStructureService } from './parametrage-structure.service';
import { ParametrageStructureComponent } from './parametrage-structure.component';
import { ParametrageStructureDetailComponent } from './parametrage-structure-detail.component';
import { ParametrageStructureUpdateComponent } from './parametrage-structure-update.component';
import { ParametrageStructureDeletePopupComponent } from './parametrage-structure-delete-dialog.component';
import { IParametrageStructure } from 'app/shared/model/parametrage-structure.model';

@Injectable({ providedIn: 'root' })
export class ParametrageStructureResolve implements Resolve<IParametrageStructure> {
    constructor(private service: ParametrageStructureService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IParametrageStructure> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<ParametrageStructure>) => response.ok),
                map((parametrageStructure: HttpResponse<ParametrageStructure>) => parametrageStructure.body)
            );
        }
        return of(new ParametrageStructure());
    }
}

export const parametrageStructureRoute: Routes = [
    {
        path: 'parametrage-structure',
        component: ParametrageStructureComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'ParametrageStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'parametrage-structure/:id/view',
        component: ParametrageStructureDetailComponent,
        resolve: {
            parametrageStructure: ParametrageStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ParametrageStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'parametrage-structure/new',
        component: ParametrageStructureUpdateComponent,
        resolve: {
            parametrageStructure: ParametrageStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ParametrageStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'parametrage-structure/:id/edit',
        component: ParametrageStructureUpdateComponent,
        resolve: {
            parametrageStructure: ParametrageStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ParametrageStructures'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const parametrageStructurePopupRoute: Routes = [
    {
        path: 'parametrage-structure/:id/delete',
        component: ParametrageStructureDeletePopupComponent,
        resolve: {
            parametrageStructure: ParametrageStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ParametrageStructures'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
