import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TraceUtilisateur } from 'app/shared/model/trace-utilisateur.model';
import { TraceUtilisateurService } from './trace-utilisateur.service';
import { TraceUtilisateurComponent } from './trace-utilisateur.component';
import { TraceUtilisateurDetailComponent } from './trace-utilisateur-detail.component';
import { TraceUtilisateurUpdateComponent } from './trace-utilisateur-update.component';
import { TraceUtilisateurDeletePopupComponent } from './trace-utilisateur-delete-dialog.component';
import { ITraceUtilisateur } from 'app/shared/model/trace-utilisateur.model';

@Injectable({ providedIn: 'root' })
export class TraceUtilisateurResolve implements Resolve<ITraceUtilisateur> {
    constructor(private service: TraceUtilisateurService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITraceUtilisateur> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TraceUtilisateur>) => response.ok),
                map((traceUtilisateur: HttpResponse<TraceUtilisateur>) => traceUtilisateur.body)
            );
        }
        return of(new TraceUtilisateur());
    }
}

export const traceUtilisateurRoute: Routes = [
    {
        path: 'trace-utilisateur',
        component: TraceUtilisateurComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TraceUtilisateurs'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'trace-utilisateur/:id/view',
        component: TraceUtilisateurDetailComponent,
        resolve: {
            traceUtilisateur: TraceUtilisateurResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TraceUtilisateurs'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'trace-utilisateur/new',
        component: TraceUtilisateurUpdateComponent,
        resolve: {
            traceUtilisateur: TraceUtilisateurResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TraceUtilisateurs'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'trace-utilisateur/:id/edit',
        component: TraceUtilisateurUpdateComponent,
        resolve: {
            traceUtilisateur: TraceUtilisateurResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TraceUtilisateurs'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const traceUtilisateurPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: TraceUtilisateurDeletePopupComponent,
        resolve: {
            traceUtilisateur: TraceUtilisateurResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TraceUtilisateurs'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
