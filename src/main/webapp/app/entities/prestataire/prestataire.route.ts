import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Prestataire } from 'app/shared/model/prestataire.model';
import { PrestataireService } from './prestataire.service';
import { PrestataireComponent } from './prestataire.component';
import { PrestataireDetailComponent } from './prestataire-detail.component';
import { PrestataireUpdateComponent } from './prestataire-update.component';
import { PrestataireDeletePopupComponent } from './prestataire-delete-dialog.component';
import { IPrestataire } from 'app/shared/model/prestataire.model';

@Injectable({ providedIn: 'root' })
export class PrestataireResolve implements Resolve<IPrestataire> {
    constructor(private service: PrestataireService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IPrestataire> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Prestataire>) => response.ok),
                map((prestataire: HttpResponse<Prestataire>) => prestataire.body)
            );
        }
        return of(new Prestataire());
    }
}

export const prestataireRoute: Routes = [
    {
        path: 'prestataire',
        component: PrestataireComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Prestataires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'prestataire/:id/view',
        component: PrestataireDetailComponent,
        resolve: {
            prestataire: PrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Prestataires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'prestataire/new',
        component: PrestataireUpdateComponent,
        resolve: {
            prestataire: PrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Prestataires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'prestataire/:id/edit',
        component: PrestataireUpdateComponent,
        resolve: {
            prestataire: PrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Prestataires'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const prestatairePopupRoute: Routes = [
    {
        path: 'prestataire/:id/delete',
        component: PrestataireDeletePopupComponent,
        resolve: {
            prestataire: PrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Prestataires'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
