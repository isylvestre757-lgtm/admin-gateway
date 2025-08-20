import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { INomenclature } from 'app/shared/model/nomenclature.model';
import { NomenclatureService } from './nomenclature.service';

@Component({
    selector: 'jhi-nomenclature-delete-dialog',
    templateUrl: './nomenclature-delete-dialog.component.html'
})
export class NomenclatureDeleteDialogComponent {
    nomenclature: INomenclature;

    constructor(
        protected nomenclatureService: NomenclatureService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.nomenclatureService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'nomenclatureListModification',
                content: 'Deleted an nomenclature'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-nomenclature-delete-popup',
    template: ''
})
export class NomenclatureDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ nomenclature }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(NomenclatureDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.nomenclature = nomenclature;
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
