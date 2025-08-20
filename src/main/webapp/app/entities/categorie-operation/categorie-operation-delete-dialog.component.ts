import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ICategorieOperation } from 'app/shared/model/categorie-operation.model';
import { CategorieOperationService } from './categorie-operation.service';

@Component({
    selector: 'jhi-categorie-operation-delete-dialog',
    templateUrl: './categorie-operation-delete-dialog.component.html'
})
export class CategorieOperationDeleteDialogComponent {
    categorieOperation: ICategorieOperation;

    constructor(
        protected categorieOperationService: CategorieOperationService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.categorieOperationService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'categorieOperationListModification',
                content: 'Suppression catégorie opération réussie !'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-categorie-operation-delete-popup',
    template: ''
})
export class CategorieOperationDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ categorieOperation }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(CategorieOperationDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.categorieOperation = categorieOperation;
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
