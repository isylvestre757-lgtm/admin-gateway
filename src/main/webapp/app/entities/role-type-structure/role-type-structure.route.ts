import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { RoleTypeStructure } from 'app/shared/model/role-type-structure.model';
import { RoleTypeStructureService } from './role-type-structure.service';
import { RoleTypeStructureComponent } from './role-type-structure.component';
import { RoleTypeStructureDetailComponent } from './role-type-structure-detail.component';
import { RoleTypeStructureUpdateComponent } from './role-type-structure-update.component';
import { RoleTypeStructureDeletePopupComponent } from './role-type-structure-delete-dialog.component';
import { IRoleTypeStructure } from 'app/shared/model/role-type-structure.model';

@Injectable({ providedIn: 'root' })
export class RoleTypeStructureResolve implements Resolve<IRoleTypeStructure> {
    constructor(private service: RoleTypeStructureService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IRoleTypeStructure> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<RoleTypeStructure>) => response.ok),
                map((roleTypeStructure: HttpResponse<RoleTypeStructure>) => roleTypeStructure.body)
            );
        }
        return of(new RoleTypeStructure());
    }
}

export const roleTypeStructureRoute: Routes = [
    {
        path: 'role-type-structure',
        component: RoleTypeStructureComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'RoleTypeStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: RoleTypeStructureDetailComponent,
        resolve: {
            roleTypeStructure: RoleTypeStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'RoleTypeStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: RoleTypeStructureUpdateComponent,
        resolve: {
            roleTypeStructure: RoleTypeStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'RoleTypeStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: RoleTypeStructureUpdateComponent,
        resolve: {
            roleTypeStructure: RoleTypeStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'RoleTypeStructures'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const roleTypeStructurePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: RoleTypeStructureDeletePopupComponent,
        resolve: {
            roleTypeStructure: RoleTypeStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'RoleTypeStructures'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
