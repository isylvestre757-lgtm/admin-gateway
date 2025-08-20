import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Structure } from 'app/shared/model/structure.model';
import { StructureService } from './structure.service';
import { StructureComponent } from './structure.component';
import { StructureDetailComponent } from './structure-detail.component';
import { StructureUpdateComponent } from './structure-update.component';
import { StructureDeletePopupComponent } from './structure-delete-dialog.component';
import { IStructure } from 'app/shared/model/structure.model';

@Injectable({ providedIn: 'root' })
export class StructureResolve implements Resolve<IStructure> {
    constructor(private service: StructureService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IStructure> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Structure>) => response.ok),
                map((structure: HttpResponse<Structure>) => structure.body)
            );
        }
        return of(new Structure());
    }
}

export const structureRoute: Routes = [
    {
        path: 'structure',
        component: StructureComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Structures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'structure/:id/view',
        component: StructureDetailComponent,
        resolve: {
            structure: StructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Structures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'structure/new',
        component: StructureUpdateComponent,
        resolve: {
            structure: StructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Structures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'structure/:id/edit',
        component: StructureUpdateComponent,
        resolve: {
            structure: StructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Structures'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const structurePopupRoute: Routes = [
    {
        path: 'structure/:id/delete',
        component: StructureDeletePopupComponent,
        resolve: {
            structure: StructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Structures'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
