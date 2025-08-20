import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { CategorieDepense } from 'app/shared/model/categorie-depense.model';
import { CategorieDepenseService } from './categorie-depense.service';
import { CategorieDepenseComponent } from './categorie-depense.component';
import { CategorieDepenseDetailComponent } from './categorie-depense-detail.component';
import { CategorieDepenseUpdateComponent } from './categorie-depense-update.component';
import { CategorieDepenseDeletePopupComponent } from './categorie-depense-delete-dialog.component';
import { ICategorieDepense } from 'app/shared/model/categorie-depense.model';

@Injectable({ providedIn: 'root' })
export class CategorieDepenseResolve implements Resolve<ICategorieDepense> {
    constructor(private service: CategorieDepenseService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ICategorieDepense> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<CategorieDepense>) => response.ok),
                map((categorieDepense: HttpResponse<CategorieDepense>) => categorieDepense.body)
            );
        }
        return of(new CategorieDepense());
    }
}

export const categorieDepenseRoute: Routes = [
    {
        path: 'categorie-depense',
        component: CategorieDepenseComponent,
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CategorieDepenses'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'categorie-depense/:id/view',
        component: CategorieDepenseDetailComponent,
        resolve: {
            categorieDepense: CategorieDepenseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CategorieDepenses'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'categorie-depense/new',
        component: CategorieDepenseUpdateComponent,
        resolve: {
            categorieDepense: CategorieDepenseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CategorieDepenses'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'categorie-depense/:id/edit',
        component: CategorieDepenseUpdateComponent,
        resolve: {
            categorieDepense: CategorieDepenseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CategorieDepenses'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const categorieDepensePopupRoute: Routes = [
    {
        path: 'categorie-depense/:id/delete',
        component: CategorieDepenseDeletePopupComponent,
        resolve: {
            categorieDepense: CategorieDepenseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'CategorieDepenses'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
