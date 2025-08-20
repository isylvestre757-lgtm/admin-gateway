import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Billetage } from 'app/shared/model/billetage.model';
import { BilletageService } from './billetage.service';
import { BilletageComponent } from './billetage.component';
import { BilletageDetailComponent } from './billetage-detail.component';
import { BilletageUpdateComponent } from './billetage-update.component';
import { BilletageDeletePopupComponent } from './billetage-delete-dialog.component';
import { IBilletage } from 'app/shared/model/billetage.model';

@Injectable({ providedIn: 'root' })
export class BilletageResolve implements Resolve<IBilletage> {
    constructor(private service: BilletageService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IBilletage> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Billetage>) => response.ok),
                map((billetage: HttpResponse<Billetage>) => billetage.body)
            );
        }
        return of(new Billetage());
    }
}

export const billetageRoute: Routes = [
    {
        path: 'billetage',
        component: BilletageComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Billetages'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'billetage/:id/view',
        component: BilletageDetailComponent,
        resolve: {
            billetage: BilletageResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Billetages'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'billetage/new',
        component: BilletageUpdateComponent,
        resolve: {
            billetage: BilletageResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Billetages'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'billetage/:id/edit',
        component: BilletageUpdateComponent,
        resolve: {
            billetage: BilletageResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Billetages'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const billetagePopupRoute: Routes = [
    {
        path: 'billetage/:id/delete',
        component: BilletageDeletePopupComponent,
        resolve: {
            billetage: BilletageResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Billetages'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
