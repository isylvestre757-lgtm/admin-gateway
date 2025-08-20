import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITypePlanComptable } from 'app/shared/model/type-plan-comptable.model';
import { TypePlanComptableService } from './type-plan-comptable.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-type-plan-comptable-delete-dialog',
    templateUrl: './type-plan-comptable-delete-dialog.component.html'
})
export class TypePlanComptableDeleteDialogComponent {
    typePlanComptable: ITypePlanComptable;

    constructor(
        protected typePlanComptableService: TypePlanComptableService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.typePlanComptableService.delete(id).subscribe(
            (res: HttpResponse<any>) => {
                this.eventManager.broadcast({
                    name: 'typePlanComptableListModification',
                    content: 'Suppression du type plan comptable réussie.'
                });
                this.activeModal.dismiss(true);
            },
            (res: HttpErrorResponse) => {
                this.eventManager.broadcast({
                    name: 'typePlanComptableListModification',
                    content: 'Impossible de supprimer Type plan comptable.'
                });
                this.activeModal.dismiss(true);
            }
        );
    }
}

@Component({
    selector: 'jhi-type-plan-comptable-delete-popup',
    template: ''
})
export class TypePlanComptableDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typePlanComptable }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TypePlanComptableDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.typePlanComptable = typePlanComptable;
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
