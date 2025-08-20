import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITypeCaisse } from 'app/shared/model/type-caisse.model';
import { TypeCaisseService } from './type-caisse.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-type-caisse-delete-dialog',
    templateUrl: './type-caisse-delete-dialog.component.html'
})
export class TypeCaisseDeleteDialogComponent {
    typeCaisse: ITypeCaisse;

    constructor(
        protected typeCaisseService: TypeCaisseService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.typeCaisseService.delete(id).subscribe(
            response => {
                this.eventManager.broadcast({
                    name: 'typeCaisseListModification',
                    content: 'Suppression du type de caisse réussie.'
                });
                this.activeModal.dismiss(true);
            },
            (res: HttpErrorResponse) => {
                this.eventManager.broadcast({
                    name: 'typeCaisseListModification',
                    content: 'Impossibe de supprimer cette type de caisse.'
                });
                this.activeModal.dismiss(true);
            }
        );
    }
}

@Component({
    selector: 'jhi-type-caisse-delete-popup',
    template: ''
})
export class TypeCaisseDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        console.log('-------------------------------------------------------');
        this.activatedRoute.data.subscribe(({ typeCaisse }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TypeCaisseDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
                this.ngbModalRef.componentInstance.typeCaisse = typeCaisse;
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
