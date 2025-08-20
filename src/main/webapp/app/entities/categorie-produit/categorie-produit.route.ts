import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Categorie } from 'app/shared/model/categorie.model';
import { CategorieProduitService } from './categorie-produit.service';
import { CategorieProduitComponent } from './categorie-produit.component';
import { CategorieProduitDetailComponent } from './categorie-produit-detail.component';
import { CategorieProduitUpdateComponent } from './categorie-produit-update.component';
import { CategorieProduitDeletePopupComponent } from './categorie-produit-delete-dialog.component';
import { ICategorie } from 'app/shared/model/categorie.model';

@Injectable({ providedIn: 'root' })
export class CategorieProduitResolve implements Resolve<ICategorie> {
    constructor(private service: CategorieProduitService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ICategorie> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Categorie>) => response.ok),
                map((categorie: HttpResponse<Categorie>) => categorie.body)
            );
        }
        return of(new Categorie());
    }
}

export const CategorieProduitRoute: Routes = [
    {
        path: 'categorie-produit',
        component: CategorieProduitComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Categories Produits'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'categorie-produit/:id/view',
        component: CategorieProduitDetailComponent,
        resolve: {
            categorie: CategorieProduitResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Categories Produits'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'categorie-produit/new',
        component: CategorieProduitUpdateComponent,
        resolve: {
            categorie: CategorieProduitResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Categories Produits'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'categorie-produit/:id/edit',
        component: CategorieProduitUpdateComponent,
        resolve: {
            categorie: CategorieProduitResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Categories Produits'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const CategorieProduitPopupRoute: Routes = [
    {
        path: 'categorie-produit/:id/delete',
        component: CategorieProduitDeletePopupComponent,
        resolve: {
            categorie: CategorieProduitResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Categories Produits'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
