import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ISpecialitePrestataire } from 'app/shared/model/admin/specialite-prestataire.model';
import { SpecialitePrestataireService } from './specialite-prestataire.service';

@Component({
    selector: 'jhi-specialite-prestataire-delete-dialog',
    templateUrl: './specialite-prestataire-delete-dialog.component.html'
})
export class SpecialitePrestataireDeleteDialogComponent {
    specialitePrestataire: ISpecialitePrestataire;

    constructor(
        protected specialitePrestataireService: SpecialitePrestataireService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.specialitePrestataireService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'specialitePrestataireListModification',
                content: 'Deleted an specialitePrestataire'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-specialite-prestataire-delete-popup',
    template: ''
})
export class SpecialitePrestataireDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ specialitePrestataire }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(SpecialitePrestataireDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.specialitePrestataire = specialitePrestataire;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/specialite-prestataire', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/specialite-prestataire', { outlets: { popup: null } }]);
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
