import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITypeMoyenPaiement } from 'app/shared/model/type-moyen-paiement.model';
import { TypeMoyenPaiementService } from './type-moyen-paiement.service';

@Component({
    selector: 'jhi-type-moyen-paiement-delete-dialog',
    templateUrl: './type-moyen-paiement-delete-dialog.component.html'
})
export class TypeMoyenPaiementDeleteDialogComponent {
    typeMoyenPaiement: ITypeMoyenPaiement;

    constructor(
        protected typeMoyenPaiementService: TypeMoyenPaiementService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.typeMoyenPaiementService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'typeMoyenPaiementListModification',
                content: 'Suppression du type de moyen paiement réussie.'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-type-moyen-paiement-delete-popup',
    template: ''
})
export class TypeMoyenPaiementDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeMoyenPaiement }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TypeMoyenPaiementDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.typeMoyenPaiement = typeMoyenPaiement;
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
