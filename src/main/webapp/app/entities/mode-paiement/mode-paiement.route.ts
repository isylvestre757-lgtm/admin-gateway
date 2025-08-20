import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ModePaiement } from 'app/shared/model/mode-paiement.model';
import { ModePaiementService } from './mode-paiement.service';
import { ModePaiementComponent } from './mode-paiement.component';
import { ModePaiementDetailComponent } from './mode-paiement-detail.component';
import { ModePaiementUpdateComponent } from './mode-paiement-update.component';
import { ModePaiementDeletePopupComponent } from './mode-paiement-delete-dialog.component';
import { IModePaiement } from 'app/shared/model/mode-paiement.model';

@Injectable({ providedIn: 'root' })
export class ModePaiementResolve implements Resolve<IModePaiement> {
    constructor(private service: ModePaiementService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ModePaiement> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<ModePaiement>) => response.ok),
                map((modePaiement: HttpResponse<ModePaiement>) => modePaiement.body)
            );
        }
        return of(new ModePaiement());
    }
}

export const modePaiementRoute: Routes = [
    {
        path: 'mode-paiement',
        component: ModePaiementComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'ModePaiements'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'mode-paiement/:id/view',
        component: ModePaiementDetailComponent,
        resolve: {
            modePaiement: ModePaiementResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ModePaiements'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'mode-paiement/new',
        component: ModePaiementUpdateComponent,
        resolve: {
            modePaiement: ModePaiementResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ModePaiements'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'mode-paiement/:id/edit',
        component: ModePaiementUpdateComponent,
        resolve: {
            modePaiement: ModePaiementResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ModePaiements'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const modePaiementPopupRoute: Routes = [
    {
        path: 'mode-paiement/:id/delete',
        component: ModePaiementDeletePopupComponent,
        resolve: {
            modePaiement: ModePaiementResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'ModePaiements'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
