import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

import { VERSION } from 'app/app.constants';
import { AccountService, LoginModalService } from 'app/core';
import { ConnexionService } from 'app/connexion/connexion.service';
import { SidebarService } from '../left-side-menu/sidebar.service';

@Component({
    selector: 'jhi-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['navbar.scss']
})
export class NavbarComponent implements OnInit {
    inProduction: boolean;
    isNavbarCollapsed: boolean;
    languages: any[];
    swaggerEnabled: boolean;
    modalRef: NgbModalRef;
    version: string;
    account: Account;
    // @Input() leftMenuHidden: boolean;
    @Output() toggleBtnLeftMenuEvent = new EventEmitter<boolean>();

    constructor(
        private connexionService: ConnexionService,
        private accountService: AccountService,
        private loginModalService: LoginModalService,
        private router: Router,
        public sidebarservice: SidebarService
    ) {
        this.version = VERSION ? 'v' + VERSION : '';
        this.isNavbarCollapsed = true;
    }

    ngOnInit() {
        this.accountService.identity().then(account => {
            this.account = account;
        });
    }

    // toggleLeftMenu() {
    //     this.leftMenuHidden = !this.leftMenuHidden;
    //     this.toggleBtnLeftMenuEvent.emit(this.leftMenuHidden);
    // }

    collapseNavbar() {
        this.isNavbarCollapsed = true;
    }

    isAuthenticated() {
        return this.accountService.isAuthenticated();
    }

    login() {
        this.loginModalService.open();
    }

    logout() {
        localStorage.setItem('account_id', JSON.stringify(0));
        this.collapseNavbar();
        this.connexionService.logout();
        // localStorage.clear();
        this.router.navigate(['login']);
    }

    toggleNavbar() {
        this.isNavbarCollapsed = !this.isNavbarCollapsed;
    }

    getImageUrl() {
        return this.isAuthenticated() ? this.accountService.getImageUrl() : null;
    }
    toggleSidebar() {
        this.sidebarservice.setSidebarState(!this.sidebarservice.getSidebarState());
    }
    getSideBarState() {
        return this.sidebarservice.getSidebarState();
    }

    hideSidebar() {
        this.sidebarservice.setSidebarState(true);
    }
}
