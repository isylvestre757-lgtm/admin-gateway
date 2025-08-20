import { Route, Routes } from '@angular/router';
import { UserRouteAccessService } from 'app/core';
import { DashbordComponent } from './dashbord.component';
import { DashbordUtilisateursComponent } from './dashbord-utilisateurs.component';
import { DashbordPrestatairesComponent } from './dashbord-prestataires.component';
import { DashbordAssureursComponent } from './dashbord-assureurs.component';
import { JhiResolvePagingParams } from 'ng-jhipster';
import { DashbordRegimesComponent } from './dashbord-regimes.component';

export const DASHBORD_ROUTE: Routes = [
    {
        path: 'dashbord',
        component: DashbordComponent,
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Dashbord'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'dashbord/utilisateurs',
        component: DashbordUtilisateursComponent,
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Details Utilisateurs'
        },
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'dashbord/prestataires',
        component: DashbordPrestatairesComponent,
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Details Prestataires'
        },
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'dashbord/assureurs',
        component: DashbordAssureursComponent,
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Details Assureurs'
        },
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'dashbord/regimes',
        component: DashbordRegimesComponent,
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Details Régimes'
        },
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        canActivate: [UserRouteAccessService]
    }
];
