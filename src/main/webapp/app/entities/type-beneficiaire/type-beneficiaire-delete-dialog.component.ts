import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITypeBeneficiaire } from 'app/shared/model/type-beneficiaire.model';
import { TypeBeneficiaireService } from './type-beneficiaire.service';

@Component({
    selector: 'jhi-type-beneficiaire-delete-dialog',
    templateUrl: './type-beneficiaire-delete-dialog.component.html'
})
export class TypeBeneficiaireDeleteDialogComponent {
    typeBeneficiaire: ITypeBeneficiaire;

    constructor(
        protected typeBeneficiaireService: TypeBeneficiaireService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.typeBeneficiaireService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'typeBeneficiaireListModification',
                content: 'Deleted an typeBeneficiaire'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-type-beneficiaire-delete-popup',
    template: ''
})
export class TypeBeneficiaireDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeBeneficiaire }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TypeBeneficiaireDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.typeBeneficiaire = typeBeneficiaire;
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
