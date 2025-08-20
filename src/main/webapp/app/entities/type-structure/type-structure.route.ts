import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypeStructure } from 'app/shared/model/type-structure.model';
import { TypeStructureService } from './type-structure.service';
import { TypeStructureComponent } from './type-structure.component';
import { TypeStructureDetailComponent } from './type-structure-detail.component';
import { TypeStructureUpdateComponent } from './type-structure-update.component';
import { TypeStructureDeletePopupComponent } from './type-structure-delete-dialog.component';
import { ITypeStructure } from 'app/shared/model/type-structure.model';

@Injectable({ providedIn: 'root' })
export class TypeStructureResolve implements Resolve<ITypeStructure> {
    constructor(private service: TypeStructureService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypeStructure> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypeStructure>) => response.ok),
                map((typeStructure: HttpResponse<TypeStructure>) => typeStructure.body)
            );
        }
        return of(new TypeStructure());
    }
}

export const typeStructureRoute: Routes = [
    {
        path: 'type-structure',
        component: TypeStructureComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypeStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-structure/:id/view',
        component: TypeStructureDetailComponent,
        resolve: {
            typeStructure: TypeStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-structure/new',
        component: TypeStructureUpdateComponent,
        resolve: {
            typeStructure: TypeStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-structure/:id/edit',
        component: TypeStructureUpdateComponent,
        resolve: {
            typeStructure: TypeStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeStructures'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typeStructurePopupRoute: Routes = [
    {
        path: 'type-structure/:id/delete',
        component: TypeStructureDeletePopupComponent,
        resolve: {
            typeStructure: TypeStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeStructures'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
