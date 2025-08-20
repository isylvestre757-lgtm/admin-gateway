import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ICategorieTB } from 'app/shared/model/categorie-tb.model';
import { CategorieTBService } from './categorie-tb.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-categorie-tb-delete-dialog',
    templateUrl: './categorie-tb-delete-dialog.component.html'
})
export class CategorieTBDeleteDialogComponent {
    categorie: ICategorieTB;

    constructor(
        protected categorieTBService: CategorieTBService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.categorieTBService.delete(id).subscribe(
            (response: HttpResponse<any>) => {
                this.eventManager.broadcast({
                    name: 'categorieListModification',
                    content: 'Catégorie type bénéficiaire supprimée avec succès.'
                });
                this.activeModal.dismiss(true);
            },
            (response: HttpErrorResponse) => {
                this.eventManager.broadcast({
                    name: 'categorieListModification',
                    content: 'Impossible de supprimer cette categorie type bénéficiaire.'
                });
                this.activeModal.dismiss(true);
            }
        );
    }
}

@Component({
    selector: 'jhi-categorie-delete-popup',
    template: ''
})
export class CategorieTBDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ categorie }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(CategorieTBDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.categorie = categorie;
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
