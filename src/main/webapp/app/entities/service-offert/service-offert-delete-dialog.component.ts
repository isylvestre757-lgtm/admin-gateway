import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { ServiceOffertService } from './service-offert.service';
import { HttpResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-service-offert-delete-dialog',
    templateUrl: './service-offert-delete-dialog.component.html'
})
export class ServiceOffertDeleteDialogComponent {
    serviceOffert: IServiceOffert;

    constructor(
        protected serviceOffertService: ServiceOffertService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.serviceOffertService.delete(id).subscribe((res: HttpResponse<any>) => {
            this.eventManager.broadcast({
                name: 'serviceOffertListModification',
                content: 'Suppression du service Offert réussie.'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-service-offert-delete-popup',
    template: ''
})
export class ServiceOffertDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ serviceOffert }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(ServiceOffertDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.serviceOffert = serviceOffert;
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
