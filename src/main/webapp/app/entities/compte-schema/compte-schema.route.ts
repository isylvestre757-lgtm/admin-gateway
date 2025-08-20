import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { CompteSchema } from 'app/shared/model/compte-schema.model';
import { CompteSchemaService } from './compte-schema.service';
import { CompteSchemaComponent } from './compte-schema.component';
import { CompteSchemaDetailComponent } from './compte-schema-detail.component';
import { CompteSchemaUpdateComponent } from './compte-schema-update.component';
import { CompteSchemaDeletePopupComponent } from './compte-schema-delete-dialog.component';
import { ICompteSchema } from 'app/shared/model/compte-schema.model';

@Injectable({ providedIn: 'root' })
export class CompteSchemaResolve implements Resolve<ICompteSchema> {
    constructor(private service: CompteSchemaService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ICompteSchema> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<CompteSchema>) => response.ok),
                map((compteSchema: HttpResponse<CompteSchema>) => compteSchema.body)
            );
        }
        return of(new CompteSchema());
    }
}

export const compteSchemaRoute: Routes = [
    {
        path: 'compte-schema',
        component: CompteSchemaComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'CompteSchemas'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'compte-schema/:id/view',
        component: CompteSchemaDetailComponent,
        resolve: {
            compteSchema: CompteSchemaResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CompteSchemas'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'compte-schema/new',
        component: CompteSchemaUpdateComponent,
        resolve: {
            compteSchema: CompteSchemaResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CompteSchemas'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'compte-schema/:id/edit',
        component: CompteSchemaUpdateComponent,
        resolve: {
            compteSchema: CompteSchemaResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CompteSchemas'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const compteSchemaPopupRoute: Routes = [
    {
        path: 'compte-schema/:id/delete',
        component: CompteSchemaDeletePopupComponent,
        resolve: {
            compteSchema: CompteSchemaResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CompteSchemas'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
