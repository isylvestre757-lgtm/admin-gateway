import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IUniteprestationPrestation } from 'app/shared/model/uniteprestation-prestation.model';
import { UniteprestationPrestationService } from './uniteprestation-prestation.service';

@Component({
    selector: 'jhi-uniteprestation-prestation-delete-dialog',
    templateUrl: './uniteprestation-prestation-delete-dialog.component.html'
})
export class UniteprestationPrestationDeleteDialogComponent {
    uniteprestationPrestation: IUniteprestationPrestation;

    constructor(
        protected uniteprestationPrestationService: UniteprestationPrestationService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.uniteprestationPrestationService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'uniteprestationPrestationListModification',
                content: 'Deleted an uniteprestationPrestation'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-uniteprestation-prestation-delete-popup',
    template: ''
})
export class UniteprestationPrestationDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ uniteprestationPrestation }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(UniteprestationPrestationDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.uniteprestationPrestation = uniteprestationPrestation;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/uniteprestation-prestation', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/uniteprestation-prestation', { outlets: { popup: null } }]);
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
