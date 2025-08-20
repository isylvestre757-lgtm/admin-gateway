import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IServiceoffertPrestation } from 'app/shared/model/serviceoffert-prestation.model';
import { ServiceoffertPrestationService } from './serviceoffert-prestation.service';

@Component({
    selector: 'jhi-serviceoffert-prestation-delete-dialog',
    templateUrl: './serviceoffert-prestation-delete-dialog.component.html'
})
export class ServiceoffertPrestationDeleteDialogComponent {
    serviceoffertPrestation: IServiceoffertPrestation;

    constructor(
        protected serviceoffertPrestationService: ServiceoffertPrestationService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.serviceoffertPrestationService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'serviceoffertPrestationListModification',
                content: 'Deleted an serviceoffertPrestation'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-serviceoffert-prestation-delete-popup',
    template: ''
})
export class ServiceoffertPrestationDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ serviceoffertPrestation }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(ServiceoffertPrestationDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.serviceoffertPrestation = serviceoffertPrestation;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/serviceoffert-prestation', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/serviceoffert-prestation', { outlets: { popup: null } }]);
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
