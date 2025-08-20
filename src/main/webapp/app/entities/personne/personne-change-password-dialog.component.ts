import { Component, OnInit, OnDestroy, ElementRef, Renderer } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager, JhiAlertService } from 'ng-jhipster';

import { User, UserService, IUser } from 'app/core';
import { PersonneService } from './personne.service';
import { PasswordResetFinishService } from 'app/account/password-reset/finish/password-reset-finish.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-personne-change-password-dialog',
    templateUrl: './personne-change-password-dialog.component.html'
})
export class PersonneChangePasswordDialogComponent {
    user: User;
    confirmPassword: string;
    doNotMatch: string;
    error: string;
    resetAccount: any;
    success: string;
    modalRef: NgbModalRef;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected personneService: PersonneService,
        public activeModal: NgbActiveModal,
        private eventManager: JhiEventManager,
        private elementRef: ElementRef,
        private renderer: Renderer
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    ngOnInit() {
        this.resetAccount = {};
    }

    ngAfterViewInit() {
        if (this.elementRef.nativeElement.querySelector('#password') != null) {
            this.renderer.invokeElementMethod(this.elementRef.nativeElement.querySelector('#password'), 'focus', []);
        }
    }

    finishReset() {
        this.doNotMatch = null;
        this.error = null;
        if (this.resetAccount.password !== this.confirmPassword) {
            this.doNotMatch = 'ERROR';
        } else {
            this.personneService.changePassword(this.user.email, this.resetAccount.password).subscribe(
                () => {
                    this.success = 'OK';
                    this.jhiAlertService.info('Le mot de passe a été réinitialisé avec succès.', null, null);
                    this.eventManager.broadcast({
                        name: 'userChangePassword',
                        content: 'Change password user'
                    });
                    this.activeModal.dismiss(true);
                },
                () => {
                    this.success = null;
                    this.error = 'ERROR';
                }
            );
        }
    }
    onError(message: string) {}
}

@Component({
    selector: 'jhi-personne-delete-user-popup',
    template: ''
})
export class PersonneChangePasswordPopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ user }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(PersonneChangePasswordDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.user = user;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        this.ngbModalRef = null;
                    }
                );
            }, 0);
        });
    }

    ngOnDestroy() {
        this.ngbModalRef = null;
    }
}
