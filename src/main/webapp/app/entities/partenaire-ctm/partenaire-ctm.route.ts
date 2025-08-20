import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { PartenaireCtm } from 'app/shared/model/partenaire-ctm.model';
import { PartenaireCtmService } from './partenaire-ctm.service';
import { PartenaireCtmComponent } from './partenaire-ctm.component';
import { PartenaireCtmDetailComponent } from './partenaire-ctm-detail.component';
import { PartenaireCtmUpdateComponent } from './partenaire-ctm-update.component';
import { PartenaireCtmDeletePopupComponent } from './partenaire-ctm-delete-dialog.component';
import { IPartenaireCtm } from 'app/shared/model/partenaire-ctm.model';

@Injectable({ providedIn: 'root' })
export class PartenaireCtmResolve implements Resolve<IPartenaireCtm> {
    constructor(private service: PartenaireCtmService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<PartenaireCtm> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<PartenaireCtm>) => response.ok),
                map((partenaireCtm: HttpResponse<PartenaireCtm>) => partenaireCtm.body)
            );
        }
        return of(new PartenaireCtm());
    }
}

export const partenaireCtmRoute: Routes = [
    {
        path: 'partenaire-ctm',
        component: PartenaireCtmComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'PartenaireCtms'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'partenaire-ctm/:id/view',
        component: PartenaireCtmDetailComponent,
        resolve: {
            partenaireCtm: PartenaireCtmResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PartenaireCtms'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'partenaire-ctm/new',
        component: PartenaireCtmUpdateComponent,
        resolve: {
            partenaireCtm: PartenaireCtmResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PartenaireCtms'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'partenaire-ctm/:id/edit',
        component: PartenaireCtmUpdateComponent,
        resolve: {
            partenaireCtm: PartenaireCtmResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PartenaireCtms'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const partenaireCtmPopupRoute: Routes = [
    {
        path: 'partenaire-ctm/:id/delete',
        component: PartenaireCtmDeletePopupComponent,
        resolve: {
            partenaireCtm: PartenaireCtmResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PartenaireCtms'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
