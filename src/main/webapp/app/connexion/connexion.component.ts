import { Component, OnInit, Renderer, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { AccountService, Account, AuthServerProvider } from 'app/core';
import { ConnexionService } from './connexion.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { Observable } from 'rxjs';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { SERVICE_APPLICATION } from 'app/app.constants';
import { UserInfos, IUserInfos } from 'app/shared/dto/userInfos';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
    selector: 'jhi-connexion',
    templateUrl: './connexion.component.html',
    styles: []
})
export class ConnexionComponent implements OnInit {
    authenticationError: boolean;
    applicationAutorizationError: boolean;
    password: string;
    rememberMe: boolean;
    username: string;
    credentials: any;
    account: Account;
    modalRef: NgbModalRef;
    userInfos: UserInfos;
    constructor(
        private authServerProvider: AuthServerProvider,
        private accountService: AccountService,
        private connexionService: ConnexionService,
        //   private eventManager: JhiEventManager,
        private stateStorageService: StateStorageService,
        private router: Router,
        private spinner: NgxSpinnerService
    ) {
        this.credentials = {};
    }

    ngOnInit() {
        //setTimeout(() => this.renderer.invokeElementMethod(this.elementRef.nativeElement.querySelector('#username'), 'focus', []), 0);
        this.accountService.authenticate(null);
    }

    cancel() {
        this.credentials = {
            username: null,
            password: null,
            rememberMe: true
        };
        this.authenticationError = false;
        this.applicationAutorizationError = false;
        //   this.activeModal.dismiss('cancel');
    }

    login() {
        /** spinner starts on init */
        this.spinner.show();

        this.authServerProvider
            .login({
                username: this.username,
                password: this.password,
                rememberMe: this.rememberMe
            })
            .subscribe(
                data => {
                    this.afficheMenu(this.username);
                    this.authenticationError = false;
                },
                err => {
                    this.spinner.hide();
                    this.authenticationError = true;
                }
            );
    }
    afficheMenu(username: string) {
        this.authServerProvider.getAffectationByUsername(username).subscribe(
            (res: HttpResponse<IUserInfos>) => {
                this.userInfos = res.body;
                console.log(this.userInfos);
                this.storeUserInfos(this.userInfos);

                if (this.userInfos.application === undefined) {
                    this.connexionService.logout();
                    this.applicationAutorizationError = true;
                } else {
                    if (this.userInfos.application === SERVICE_APPLICATION) {
                        this.applicationAutorizationError = false;
                        this.router.navigate(['/dashbord']);
                        //this.connexionService.getMenu(username);
                    } else {
                        this.connexionService.logout();
                        this.applicationAutorizationError = true;
                    }
                }

                this.spinner.hide();
            },
            (res: HttpErrorResponse) => {
                this.spinner.hide();
                this.applicationAutorizationError = true;
            }
        );
    }

    register() {
        this.router.navigate(['/register']);
    }

    requestResetPassword() {
        this.router.navigate(['/reset', 'request']);
    }

    storeUserInfos(userInfos: UserInfos) {
        let userConnect = JSON.stringify(userInfos);
        this.stateStorageService.storeUserInfos(userConnect);
    }
}
