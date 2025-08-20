import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IExclusionPrestation } from 'app/shared/model/exclusion-prestation.model';
import { ExclusionPrestationService } from './exclusion-prestation.service';

@Component({
    selector: 'jhi-exclusion-prestation-delete-dialog',
    templateUrl: './exclusion-prestation-delete-dialog.component.html'
})
export class ExclusionPrestationDeleteDialogComponent {
    exclusionPrestation: IExclusionPrestation;

    constructor(
        protected exclusionPrestationService: ExclusionPrestationService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.exclusionPrestationService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'exclusionPrestationListModification',
                content: 'Deleted an exclusionPrestation'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-exclusion-prestation-delete-popup',
    template: ''
})
export class ExclusionPrestationDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ exclusionPrestation }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(ExclusionPrestationDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.exclusionPrestation = exclusionPrestation;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/exclusion-prestation', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/exclusion-prestation', { outlets: { popup: null } }]);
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
