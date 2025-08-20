import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IPermission } from 'app/shared/model/permission.model';
import { AccountService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { PermissionService } from './permission.service';
import { IRole } from 'app/shared/model/role.model';
import { RoleService } from '../role/role.service';

@Component({
    selector: 'jhi-permission',
    templateUrl: './permission.component.html',
    styleUrls: ['./permission.scss']
})
export class PermissionComponent implements OnInit, OnDestroy {
    currentAccount: any;
    permissions: IPermission[];
    permissionsRole: IPermission[];
    error: any;
    success: any;
    eventSubscriber: Subscription;
    routeData: any;
    links: any;
    totalItems: any;
    queryCount: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;

    roles: IRole[];
    role: IRole;
    codeRole: any;

    constructor(
        protected permissionService: PermissionService,
        protected roleService: RoleService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager
    ) {
        this.itemsPerPage = ITEMS_PER_PAGE;
        this.routeData = this.activatedRoute.data.subscribe(data => {
            this.page = data.pagingParams.page;
            this.previousPage = data.pagingParams.page;
            this.reverse = data.pagingParams.ascending;
            this.predicate = data.pagingParams.predicate;
        });
    }

    loadAll() {
        this.permissionService
            .queryByRole({
                codeRole: this.codeRole,
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IPermission[]>) => this.paginatePermissions(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        this.roleService.queryList().subscribe(
            (res: HttpResponse<IRole[]>) => {
                this.roles = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    loadPage(page: number) {
        if (page !== this.previousPage) {
            this.previousPage = page;
            this.transition();
        }
    }

    transition() {
        this.router.navigate(['/permission'], {
            queryParams: {
                page: this.page,
                size: this.itemsPerPage,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        });
        this.loadAll();
    }

    clear() {
        this.page = 0;
        this.router.navigate([
            '/permission',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    ngOnInit() {
        this.codeRole = '';
        this.loadAll();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInPermissions();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IPermission) {
        return item.id;
    }

    registerChangeInPermissions() {
        this.eventSubscriber = this.eventManager.subscribe('permissionListModification', response => {
            this.onError(response.content);
            this.loadAll();
        });

        // this.eventSubscriber = this.eventManager.subscribe('reload', response => this.loadAll());
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected paginatePermissions(data: IPermission[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.permissions = data;
        this.permissionsRole = this.permissions;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackAppliById(index: number, item: IPermission) {
        return item.id;
    }
    trackRoleById(index: number, item: IRole) {
        return item.id;
    }
    getPermissionRole(role: IRole) {
        if (role != null) {
            this.codeRole = role.code;
            this.page = 0;
            this.loadAll();
        } else {
            this.codeRole = '';
            this.page = 0;
            this.loadAll();
        }
        // if (typeof id !== 'undefined') {
        //     this.permissionsRole = this.permissions.filter(permission => permission.role.id === id);
        // } else {
        //     this.permissionsRole = this.permissions;
        // }
        // this.totalItems = this.permissionsRole.length;
        // this.queryCount = this.permissionsRole.length;
    }
}
