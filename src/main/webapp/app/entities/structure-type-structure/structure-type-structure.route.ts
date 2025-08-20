import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { StructureTypeStructureService } from './structure-type-structure.service';
import { StructureTypeStructureComponent } from './structure-type-structure.component';
import { StructureTypeStructureDetailComponent } from './structure-type-structure-detail.component';
import { StructureTypeStructureUpdateComponent } from './structure-type-structure-update.component';
import { StructureTypeStructureDeletePopupComponent } from './structure-type-structure-delete-dialog.component';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';

@Injectable({ providedIn: 'root' })
export class StructureTypeStructureResolve implements Resolve<IStructureTypeStructure> {
    constructor(private service: StructureTypeStructureService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IStructureTypeStructure> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<StructureTypeStructure>) => response.ok),
                map((structureTypeStructure: HttpResponse<StructureTypeStructure>) => structureTypeStructure.body)
            );
        }
        return of(new StructureTypeStructure());
    }
}

export const structureTypeStructureRoute: Routes = [
    {
        path: '',
        component: StructureTypeStructureComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'StructureTypeStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: StructureTypeStructureDetailComponent,
        resolve: {
            structureTypeStructure: StructureTypeStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'StructureTypeStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: StructureTypeStructureUpdateComponent,
        resolve: {
            structureTypeStructure: StructureTypeStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'StructureTypeStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: StructureTypeStructureUpdateComponent,
        resolve: {
            structureTypeStructure: StructureTypeStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'StructureTypeStructures'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const structureTypeStructurePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: StructureTypeStructureDeletePopupComponent,
        resolve: {
            structureTypeStructure: StructureTypeStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'StructureTypeStructures'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
