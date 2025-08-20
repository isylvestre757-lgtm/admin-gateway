import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Population } from 'app/shared/model/population.model';
import { PopulationService } from './population.service';
import { PopulationComponent } from './population.component';
import { PopulationDetailComponent } from './population-detail.component';
import { PopulationUpdateComponent } from './population-update.component';
import { PopulationDeletePopupComponent } from './population-delete-dialog.component';
import { IPopulation } from 'app/shared/model/population.model';

@Injectable({ providedIn: 'root' })
export class PopulationResolve implements Resolve<IPopulation> {
    constructor(private service: PopulationService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IPopulation> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Population>) => response.ok),
                map((population: HttpResponse<Population>) => population.body)
            );
        }
        return of(new Population());
    }
}

export const populationRoute: Routes = [
    {
        path: '',
        component: PopulationComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Populations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: PopulationDetailComponent,
        resolve: {
            population: PopulationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Populations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: PopulationUpdateComponent,
        resolve: {
            population: PopulationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Populations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: PopulationUpdateComponent,
        resolve: {
            population: PopulationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Populations'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const populationPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: PopulationDeletePopupComponent,
        resolve: {
            population: PopulationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Populations'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
