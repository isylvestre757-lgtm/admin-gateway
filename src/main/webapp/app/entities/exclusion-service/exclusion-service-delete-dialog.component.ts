import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IExclusionService } from 'app/shared/model/exclusion-service.model';
import { ExclusionServiceService } from './exclusion-service.service';

@Component({
    selector: 'jhi-exclusion-service-delete-dialog',
    templateUrl: './exclusion-service-delete-dialog.component.html'
})
export class ExclusionServiceDeleteDialogComponent {
    exclusionService: IExclusionService;

    constructor(
        protected exclusionServiceService: ExclusionServiceService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.exclusionServiceService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'exclusionServiceListModification',
                content: 'Deleted an exclusionService'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-exclusion-service-delete-popup',
    template: ''
})
export class ExclusionServiceDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ exclusionService }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(ExclusionServiceDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.exclusionService = exclusionService;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/exclusion-service', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/exclusion-service', { outlets: { popup: null } }]);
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
