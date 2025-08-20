import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITypeBilletage } from 'app/shared/model/type-billetage.model';
import { TypeBilletageService } from './type-billetage.service';

@Component({
    selector: 'jhi-type-billetage-delete-dialog',
    templateUrl: './type-billetage-delete-dialog.component.html'
})
export class TypeBilletageDeleteDialogComponent {
    typeBilletage: ITypeBilletage;

    constructor(
        protected typeBilletageService: TypeBilletageService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.typeBilletageService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'typeBilletageListModification',
                content: 'Suppression du type de billetage réussie.'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-type-billetage-delete-popup',
    template: ''
})
export class TypeBilletageDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeBilletage }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TypeBilletageDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.typeBilletage = typeBilletage;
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
