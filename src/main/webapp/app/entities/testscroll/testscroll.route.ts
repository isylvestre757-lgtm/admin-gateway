import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Testscroll } from 'app/shared/model/testscroll.model';
import { TestscrollService } from './testscroll.service';
import { TestscrollComponent } from './testscroll.component';
import { TestscrollDetailComponent } from './testscroll-detail.component';
import { TestscrollUpdateComponent } from './testscroll-update.component';
import { TestscrollDeletePopupComponent } from './testscroll-delete-dialog.component';
import { ITestscroll } from 'app/shared/model/testscroll.model';

@Injectable({ providedIn: 'root' })
export class TestscrollResolve implements Resolve<ITestscroll> {
    constructor(private service: TestscrollService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITestscroll> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Testscroll>) => response.ok),
                map((testscroll: HttpResponse<Testscroll>) => testscroll.body)
            );
        }
        return of(new Testscroll());
    }
}

export const testscrollRoute: Routes = [
    {
        path: '',
        component: TestscrollComponent,
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Testscrolls'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: TestscrollDetailComponent,
        resolve: {
            testscroll: TestscrollResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Testscrolls'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: TestscrollUpdateComponent,
        resolve: {
            testscroll: TestscrollResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Testscrolls'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: TestscrollUpdateComponent,
        resolve: {
            testscroll: TestscrollResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Testscrolls'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const testscrollPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: TestscrollDeletePopupComponent,
        resolve: {
            testscroll: TestscrollResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Testscrolls'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
