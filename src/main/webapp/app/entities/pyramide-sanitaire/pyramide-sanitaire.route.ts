import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { PyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';
import { PyramideSanitaireService } from './pyramide-sanitaire.service';
import { PyramideSanitaireComponent } from './pyramide-sanitaire.component';
import { PyramideSanitaireDetailComponent } from './pyramide-sanitaire-detail.component';
import { PyramideSanitaireUpdateComponent } from './pyramide-sanitaire-update.component';
import { PyramideSanitaireDeletePopupComponent } from './pyramide-sanitaire-delete-dialog.component';
import { IPyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';
import { PyramideSanitaireTreeComponent } from './pyramide-sanitaire-tree.component';

@Injectable({ providedIn: 'root' })
export class PyramideSanitaireResolve implements Resolve<IPyramideSanitaire> {
    constructor(private service: PyramideSanitaireService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IPyramideSanitaire> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<PyramideSanitaire>) => response.ok),
                map((pyramideSanitaire: HttpResponse<PyramideSanitaire>) => pyramideSanitaire.body)
            );
        }
        return of(new PyramideSanitaire());
    }
}

export const pyramideSanitaireRoute: Routes = [
    {
        path: 'pyramide-sanitaire',
        component: PyramideSanitaireTreeComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'PyramideSanitaires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'pyramide-sanitaire/:id/view',
        component: PyramideSanitaireDetailComponent,
        resolve: {
            pyramideSanitaire: PyramideSanitaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PyramideSanitaires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'pyramide-sanitaire/new',
        component: PyramideSanitaireUpdateComponent,
        resolve: {
            pyramideSanitaire: PyramideSanitaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PyramideSanitaires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'pyramide-sanitaire/:id/edit',
        component: PyramideSanitaireUpdateComponent,
        resolve: {
            pyramideSanitaire: PyramideSanitaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PyramideSanitaires'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const pyramideSanitairePopupRoute: Routes = [
    {
        path: 'pyramide-sanitaire/:id/delete',
        component: PyramideSanitaireDeletePopupComponent,
        resolve: {
            pyramideSanitaire: PyramideSanitaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PyramideSanitaires'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
