import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { EtablissementBancaire } from 'app/shared/model/etablissement-bancaire.model';
import { EtablissementBancaireService } from './etablissement-bancaire.service';
import { EtablissementBancaireComponent } from './etablissement-bancaire.component';
import { EtablissementBancaireDetailComponent } from './etablissement-bancaire-detail.component';
import { EtablissementBancaireUpdateComponent } from './etablissement-bancaire-update.component';
import { EtablissementBancaireDeletePopupComponent } from './etablissement-bancaire-delete-dialog.component';
import { IEtablissementBancaire } from 'app/shared/model/etablissement-bancaire.model';

@Injectable({ providedIn: 'root' })
export class EtablissementBancaireResolve implements Resolve<IEtablissementBancaire> {
    constructor(private service: EtablissementBancaireService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IEtablissementBancaire> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<EtablissementBancaire>) => response.ok),
                map((etablissementBancaire: HttpResponse<EtablissementBancaire>) => etablissementBancaire.body)
            );
        }
        return of(new EtablissementBancaire());
    }
}

export const etablissementBancaireRoute: Routes = [
    {
        path: 'etablissement-bancaire',
        component: EtablissementBancaireComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'EtablissementBancaires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'etablissement-bancaire/:id/view',
        component: EtablissementBancaireDetailComponent,
        resolve: {
            etablissementBancaire: EtablissementBancaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'EtablissementBancaires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'etablissement-bancaire/new',
        component: EtablissementBancaireUpdateComponent,
        resolve: {
            etablissementBancaire: EtablissementBancaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'EtablissementBancaires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'etablissement-bancaire/:id/edit',
        component: EtablissementBancaireUpdateComponent,
        resolve: {
            etablissementBancaire: EtablissementBancaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'EtablissementBancaires'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const etablissementBancairePopupRoute: Routes = [
    {
        path: 'etablissement-bancaire/:id/delete',
        component: EtablissementBancaireDeletePopupComponent,
        resolve: {
            etablissementBancaire: EtablissementBancaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'EtablissementBancaires'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
