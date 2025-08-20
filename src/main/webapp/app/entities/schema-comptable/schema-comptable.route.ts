import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { SchemaComptable } from 'app/shared/model/schema-comptable.model';
import { SchemaComptableService } from './schema-comptable.service';
import { SchemaComptableComponent } from './schema-comptable.component';
import { SchemaComptableDetailComponent } from './schema-comptable-detail.component';
import { SchemaComptableUpdateComponent } from './schema-comptable-update.component';
import { SchemaComptableDeletePopupComponent } from './schema-comptable-delete-dialog.component';
import { ISchemaComptable } from 'app/shared/model/schema-comptable.model';

@Injectable({ providedIn: 'root' })
export class SchemaComptableResolve implements Resolve<ISchemaComptable> {
    constructor(private service: SchemaComptableService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ISchemaComptable> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<SchemaComptable>) => response.ok),
                map((schemaComptable: HttpResponse<SchemaComptable>) => schemaComptable.body)
            );
        }
        return of(new SchemaComptable());
    }
}

export const schemaComptableRoute: Routes = [
    {
        path: 'schema-comptable',
        component: SchemaComptableComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'SchemaComptables'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'schema-comptable/:id/view',
        component: SchemaComptableDetailComponent,
        resolve: {
            schemaComptable: SchemaComptableResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'SchemaComptables'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'schema-comptable/new',
        component: SchemaComptableUpdateComponent,
        resolve: {
            schemaComptable: SchemaComptableResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'SchemaComptables'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'schema-comptable/:id/edit',
        component: SchemaComptableUpdateComponent,
        resolve: {
            schemaComptable: SchemaComptableResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'SchemaComptables'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const schemaComptablePopupRoute: Routes = [
    {
        path: 'schema-comptable/:id/delete',
        component: SchemaComptableDeletePopupComponent,
        resolve: {
            schemaComptable: SchemaComptableResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'SchemaComptables'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
