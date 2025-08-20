import { Component, OnInit, Input } from '@angular/core';
import { SidebarService } from './sidebar.service';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { HttpResponse } from '@angular/common/http';
import { IMenuDto } from 'app/shared/dto/menuDto';
import { AccountService, StateStorageService, UserService, IUser } from 'app/core';
import { timer } from 'rxjs';
import { ConnexionService } from 'app/connexion/connexion.service';
import { Router } from '@angular/router';
import { JhiEventManager } from 'ng-jhipster';

@Component({
    selector: 'jhi-left-side-menu',
    templateUrl: './left-side-menu.component.html',
    styles: [],
    styleUrls: ['left-side-menu.scss'],
    animations: [
        trigger('slide', [
            state('up', style({ height: 0 })),
            state('down', style({ height: '*' })),
            transition('up <=> down', animate(200))
        ])
    ]
})
export class LeftSideMenuComponent implements OnInit {
    @Input() leftMenuHidden: boolean;
    public isCollapsed = true;
    public isCollapsed2 = true;
    menus: any;
    prenom: any;
    nom: any;
    profil: any;
    role: String[];

    constructor(
        private connexionService: ConnexionService,
        public sidebarservice: SidebarService,
        private userService: UserService,
        private accountService: AccountService,
        private stateStorageService: StateStorageService,
        protected router: Router,
        protected eventManager: JhiEventManager
    ) {
        this.leftMenuHidden = false;

        /* const source = timer(250, 500);
        const abc = source.subscribe(val => {
            if (this.connexionService.getToken() !== null) {
                this.menus = this.connexionService.menus;
                this.nom = this.connexionService.nom;
                this.prenom = this.connexionService.prenom;
                this.profil = this.connexionService.profil;
            } else {
                this.menus = null;
            }
        }); */
    }
    ngOnInit() {
        if (this.stateStorageService.getUserInfos() !== null) {
            this.getMenu(this.stateStorageService.getUserInfos().login);
        }
    }

    getState(currentMenu) {
        if (currentMenu.active) {
            return 'down';
        } else {
            return 'up';
        }
    }
    getSideBarState() {
        return this.sidebarservice.getSidebarState();
    }

    toggle(currentMenu, $event) {
        console.log('EVENT :::::::::::::::::::::::::', $event);
        console.log('CURRENT MENU :::::::::::::::::::::::::', currentMenu);
        if (currentMenu.type === 'dropdown') {
            this.menus.forEach(element => {
                if (element === currentMenu) {
                    currentMenu.active = !currentMenu.active;
                } else {
                    element.active = false;
                }
            });
        }
    }

    reload($event) {
        this.eventManager.broadcast({
            name: 'reload'
        });
    }

    getMenu(username) {
        this.userService.find(username).subscribe((res: HttpResponse<IUser>) => {
            let user = res.body;
            this.sidebarservice.findByUser(user.id).subscribe((res: HttpResponse<IMenuDto[]>) => {
                this.menus = res.body;
                this.stateStorageService.storeMenuInfos(this.menus);
            });
            this.prenom = user.firstName.charAt(0).toUpperCase();
            this.nom = user.lastName.toUpperCase();
            this.role = user.authorities;
            this.role.forEach(data => {
                // console.log(data);
                if (data === 'ROLE_USER') {
                    this.profil = 'Support Technique';
                }
                if (data === 'ROLE_ADMIN') {
                    this.profil = 'Administrateur';
                }
            });
        });
    }
}
