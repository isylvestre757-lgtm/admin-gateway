import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IEtablissementBancaire } from 'app/shared/model/etablissement-bancaire.model';
import { EtablissementBancaireService } from './etablissement-bancaire.service';

@Component({
    selector: 'jhi-etablissement-bancaire-delete-dialog',
    templateUrl: './etablissement-bancaire-delete-dialog.component.html'
})
export class EtablissementBancaireDeleteDialogComponent {
    etablissementBancaire: IEtablissementBancaire;

    constructor(
        protected etablissementBancaireService: EtablissementBancaireService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.etablissementBancaireService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'etablissementBancaireListModification',
                content: 'Suppression de l établissement bancaire réussie.'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-etablissement-bancaire-delete-popup',
    template: ''
})
export class EtablissementBancaireDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ etablissementBancaire }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(EtablissementBancaireDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.etablissementBancaire = etablissementBancaire;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate([{ outlets: { popup: null } }, { replaceUrl: true, queryParamsHandling: 'merge' }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate([{ outlets: { popup: null } }, { replaceUrl: true, queryParamsHandling: 'merge' }]);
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
