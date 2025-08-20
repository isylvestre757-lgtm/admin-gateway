import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { SpecialitePrestataire } from 'app/shared/model/admin/specialite-prestataire.model';
import { SpecialitePrestataireService } from './specialite-prestataire.service';
import { SpecialitePrestataireComponent } from './specialite-prestataire.component';
import { SpecialitePrestataireDetailComponent } from './specialite-prestataire-detail.component';
import { SpecialitePrestataireUpdateComponent } from './specialite-prestataire-update.component';
import { SpecialitePrestataireDeletePopupComponent } from './specialite-prestataire-delete-dialog.component';
import { ISpecialitePrestataire } from 'app/shared/model/admin/specialite-prestataire.model';
import { IPrestataire, Prestataire } from 'app/shared/model/prestataire.model';
import { PrestataireService } from 'app/entities/prestataire/prestataire.service';

@Injectable({ providedIn: 'root' })
export class SpecialitePrestataireResolve implements Resolve<ISpecialitePrestataire> {
    constructor(private service: SpecialitePrestataireService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ISpecialitePrestataire> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<SpecialitePrestataire>) => response.ok),
                map((specialitePrestataire: HttpResponse<SpecialitePrestataire>) => specialitePrestataire.body)
            );
        }
        return of(new SpecialitePrestataire());
    }
}

@Injectable({ providedIn: 'root' })
export class PrestataireResolve implements Resolve<IPrestataire> {
    constructor(private service: PrestataireService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IPrestataire> {
        const id = route.params['idPrestataire'] ? route.params['idPrestataire'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Prestataire>) => response.ok),
                map((prestataire: HttpResponse<Prestataire>) => prestataire.body)
            );
        }
        return of(new Prestataire());
    }
}

export const specialitePrestataireRoute: Routes = [
    {
        path: 'specialite-prestataire/:idPrestataire/prestataire',
        component: SpecialitePrestataireComponent,

        resolve: {
            pagingParams: JhiResolvePagingParams,
            prestataire: PrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'SpecialitePrestataires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'specialite-prestataire/:id/view',
        component: SpecialitePrestataireDetailComponent,
        resolve: {
            specialitePrestataire: SpecialitePrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'SpecialitePrestataires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'specialite-prestataire/new',
        component: SpecialitePrestataireUpdateComponent,
        resolve: {
            specialitePrestataire: SpecialitePrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'SpecialitePrestataires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'specialite-prestataire/:id/edit',
        component: SpecialitePrestataireUpdateComponent,
        resolve: {
            specialitePrestataire: SpecialitePrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'SpecialitePrestataires'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const specialitePrestatairePopupRoute: Routes = [
    {
        path: 'specialite-prestataire/:id/delete',
        component: SpecialitePrestataireDeletePopupComponent,
        resolve: {
            specialitePrestataire: SpecialitePrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'SpecialitePrestataires'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
