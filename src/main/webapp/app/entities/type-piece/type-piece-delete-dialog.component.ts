import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITypePiece } from 'app/shared/model/type-piece.model';
import { TypePieceService } from './type-piece.service';

@Component({
    selector: 'jhi-type-piece-delete-dialog',
    templateUrl: './type-piece-delete-dialog.component.html'
})
export class TypePieceDeleteDialogComponent {
    typePiece: ITypePiece;

    constructor(
        protected typePieceService: TypePieceService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.typePieceService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'typePieceListModification',
                content: 'Suprression du type de pièce réussie.'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-type-piece-delete-popup',
    template: ''
})
export class TypePieceDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typePiece }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TypePieceDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
                this.ngbModalRef.componentInstance.typePiece = typePiece;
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
