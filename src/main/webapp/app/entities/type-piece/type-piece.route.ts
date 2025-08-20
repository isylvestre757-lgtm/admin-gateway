import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypePiece } from 'app/shared/model/type-piece.model';
import { TypePieceService } from './type-piece.service';
import { TypePieceComponent } from './type-piece.component';
import { TypePieceDetailComponent } from './type-piece-detail.component';
import { TypePieceUpdateComponent } from './type-piece-update.component';
import { TypePieceDeletePopupComponent } from './type-piece-delete-dialog.component';
import { ITypePiece } from 'app/shared/model/type-piece.model';

@Injectable({ providedIn: 'root' })
export class TypePieceResolve implements Resolve<ITypePiece> {
    constructor(private service: TypePieceService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypePiece> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypePiece>) => response.ok),
                map((typePiece: HttpResponse<TypePiece>) => typePiece.body)
            );
        }
        return of(new TypePiece());
    }
}

export const typePieceRoute: Routes = [
    {
        path: 'type-piece',
        component: TypePieceComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TypePieces'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-piece/:id/view',
        component: TypePieceDetailComponent,
        resolve: {
            typePiece: TypePieceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypePieces'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-piece/new',
        component: TypePieceUpdateComponent,
        resolve: {
            typePiece: TypePieceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypePieces'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'type-piece/:id/edit',
        component: TypePieceUpdateComponent,
        resolve: {
            typePiece: TypePieceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypePieces'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typePiecePopupRoute: Routes = [
    {
        path: 'type-piece/:id/delete',
        component: TypePieceDeletePopupComponent,
        resolve: {
            typePiece: TypePieceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypePieces'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
