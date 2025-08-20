import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IServiceoffertMedicament } from 'app/shared/model/serviceoffert-medicament.model';
import { ServiceoffertMedicamentService } from './serviceoffert-medicament.service';

@Component({
    selector: 'jhi-serviceoffert-medicament-delete-dialog',
    templateUrl: './serviceoffert-medicament-delete-dialog.component.html'
})
export class ServiceoffertMedicamentDeleteDialogComponent {
    serviceoffertMedicament: IServiceoffertMedicament;

    constructor(
        protected serviceoffertMedicamentService: ServiceoffertMedicamentService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.serviceoffertMedicamentService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'serviceoffertMedicamentListModification',
                content: 'Deleted an serviceoffertMedicament'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-serviceoffert-medicament-delete-popup',
    template: ''
})
export class ServiceoffertMedicamentDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ serviceoffertMedicament }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(ServiceoffertMedicamentDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.serviceoffertMedicament = serviceoffertMedicament;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/serviceoffert-medicament', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/serviceoffert-medicament', { outlets: { popup: null } }]);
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
