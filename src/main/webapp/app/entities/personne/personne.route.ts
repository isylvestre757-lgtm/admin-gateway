import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService, UserService, User } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Personne } from 'app/shared/model/personne.model';
import { PersonneService } from './personne.service';
import { PersonneComponent } from './personne.component';
import { PersonneDetailComponent } from './personne-detail.component';
import { PersonneAddUserComponent } from './personne-adduser.component';
import { PersonneUpdateComponent } from './personne-update.component';
import { PersonneDeletePopupComponent } from './personne-delete-dialog.component';
import { PersonneDeleteUserPopupComponent } from './personne-delete-user-dialog.component';
import { PersonneChangePasswordPopupComponent } from './personne-change-password-dialog.component';

import { IPersonne } from 'app/shared/model/personne.model';

@Injectable({ providedIn: 'root' })
export class PersonneResolve implements Resolve<IPersonne> {
    constructor(private service: PersonneService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<Personne> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Personne>) => response.ok),
                map((personne: HttpResponse<Personne>) => personne.body)
            );
        }
        return of(new Personne());
    }
}

@Injectable({ providedIn: 'root' })
export class UserMgmtResolve implements Resolve<any> {
    constructor(private service: UserService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        const id = route.params['login'] ? route.params['login'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<User>) => response.ok),
                map((user: HttpResponse<User>) => user.body)
            );
        }
        return of(new User());
    }
}

export const personneRoute: Routes = [
    {
        path: 'personne',
        component: PersonneComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Personnes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'personne/:id/view',
        component: PersonneDetailComponent,
        resolve: {
            personne: PersonneResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Personnes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'personne/:id/addUser',
        component: PersonneAddUserComponent,
        resolve: {
            personne: PersonneResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Personnes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'personne/new',
        component: PersonneUpdateComponent,
        resolve: {
            personne: PersonneResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Personnes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'personne/:id/edit',
        component: PersonneUpdateComponent,
        resolve: {
            personne: PersonneResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Personnes'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const personnePopupRoute: Routes = [
    {
        path: 'personne/:id/delete',
        component: PersonneDeletePopupComponent,
        resolve: {
            personne: PersonneResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Personnes'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    },
    {
        path: 'personne/deleteUser/:login',
        component: PersonneDeleteUserPopupComponent,
        resolve: {
            user: UserMgmtResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Personnes'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    },
    {
        path: 'personne/changePassword/:login',
        component: PersonneChangePasswordPopupComponent,
        resolve: {
            user: UserMgmtResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Personnes'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
