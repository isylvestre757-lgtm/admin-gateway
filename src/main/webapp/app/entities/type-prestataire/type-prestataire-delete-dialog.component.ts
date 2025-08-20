import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { TypePrestataireService } from './type-prestataire.service';
import { HttpResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-type-prestataire-delete-dialog',
    templateUrl: './type-prestataire-delete-dialog.component.html'
})
export class TypePrestataireDeleteDialogComponent {
    typePrestataire: ITypePrestataire;

    constructor(
        protected typePrestataireService: TypePrestataireService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.typePrestataireService.delete(id).subscribe((response: HttpResponse<any>) => {
            this.eventManager.broadcast({
                name: 'typePrestataireListModification',
                content: 'Type prestataire supprimée avec succès'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-type-prestataire-delete-popup',
    template: ''
})
export class TypePrestataireDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typePrestataire }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TypePrestataireDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.typePrestataire = typePrestataire;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        // this.router.navigate(['/type-prestataire', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        // this.router.navigate(['/type-prestataire', { outlets: { popup: null } }]);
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
