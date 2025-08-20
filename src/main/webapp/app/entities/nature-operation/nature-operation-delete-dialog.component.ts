import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { INatureOperation } from 'app/shared/model/nature-operation.model';
import { NatureOperationService } from './nature-operation.service';

@Component({
    selector: 'jhi-nature-operation-delete-dialog',
    templateUrl: './nature-operation-delete-dialog.component.html'
})
export class NatureOperationDeleteDialogComponent {
    natureOperation: INatureOperation;

    constructor(
        protected natureOperationService: NatureOperationService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.natureOperationService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'natureOperationListModification',
                content: 'Suppréssion nature opération réussie !'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-nature-operation-delete-popup',
    template: ''
})
export class NatureOperationDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ natureOperation }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(NatureOperationDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.natureOperation = natureOperation;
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
