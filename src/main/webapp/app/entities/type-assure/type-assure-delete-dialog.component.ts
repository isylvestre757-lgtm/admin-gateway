import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITypeAssure } from 'app/shared/model/type-assure.model';
import { TypeAssureService } from './type-assure.service';

@Component({
    selector: 'jhi-type-assure-delete-dialog',
    templateUrl: './type-assure-delete-dialog.component.html'
})
export class TypeAssureDeleteDialogComponent {
    typeAssure: ITypeAssure;

    constructor(
        protected typeAssureService: TypeAssureService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.typeAssureService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'typeAssureListModification',
                content: 'Deleted an typeAssure'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-type-assure-delete-popup',
    template: ''
})
export class TypeAssureDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeAssure }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TypeAssureDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
                this.ngbModalRef.componentInstance.typeAssure = typeAssure;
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
