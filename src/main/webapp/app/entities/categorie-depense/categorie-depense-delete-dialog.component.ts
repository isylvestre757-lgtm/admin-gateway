import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ICategorieDepense } from 'app/shared/model/categorie-depense.model';
import { CategorieDepenseService } from './categorie-depense.service';

@Component({
    selector: 'jhi-categorie-depense-delete-dialog',
    templateUrl: './categorie-depense-delete-dialog.component.html'
})
export class CategorieDepenseDeleteDialogComponent {
    categorieDepense: ICategorieDepense;

    constructor(
        protected categorieDepenseService: CategorieDepenseService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.categorieDepenseService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'categorieDepenseListModification',
                content: 'Suppression catégorie de dépenses réussie !'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-categorie-depense-delete-popup',
    template: ''
})
export class CategorieDepenseDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ categorieDepense }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(CategorieDepenseDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.categorieDepense = categorieDepense;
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
