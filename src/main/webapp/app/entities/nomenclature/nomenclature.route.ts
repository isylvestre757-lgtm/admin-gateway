import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Nomenclature } from 'app/shared/model/nomenclature.model';
import { NomenclatureService } from './nomenclature.service';
import { NomenclatureComponent } from './nomenclature.component';
import { NomenclatureDetailComponent } from './nomenclature-detail.component';
import { NomenclatureUpdateComponent } from './nomenclature-update.component';
import { NomenclatureDeletePopupComponent } from './nomenclature-delete-dialog.component';
import { INomenclature } from 'app/shared/model/nomenclature.model';

@Injectable({ providedIn: 'root' })
export class NomenclatureResolve implements Resolve<INomenclature> {
    constructor(private service: NomenclatureService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<Nomenclature> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Nomenclature>) => response.ok),
                map((nomenclature: HttpResponse<Nomenclature>) => nomenclature.body)
            );
        }
        return of(new Nomenclature());
    }
}

export const nomenclatureRoute: Routes = [
    {
        path: 'nomenclature',
        component: NomenclatureComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Nomenclatures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'nomenclature/:id/view',
        component: NomenclatureDetailComponent,
        resolve: {
            nomenclature: NomenclatureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Nomenclatures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'nomenclature/new',
        component: NomenclatureUpdateComponent,
        resolve: {
            nomenclature: NomenclatureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Nomenclatures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'nomenclature/:id/edit',
        component: NomenclatureUpdateComponent,
        resolve: {
            nomenclature: NomenclatureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Nomenclatures'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const nomenclaturePopupRoute: Routes = [
    {
        path: 'nomenclature/:id/delete',
        component: NomenclatureDeletePopupComponent,
        resolve: {
            nomenclature: NomenclatureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Nomenclatures'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
