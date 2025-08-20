import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IPyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';
import { PyramideSanitaireService } from './pyramide-sanitaire.service';

@Component({
    selector: 'jhi-pyramide-sanitaire-delete-dialog',
    templateUrl: './pyramide-sanitaire-delete-dialog.component.html'
})
export class PyramideSanitaireDeleteDialogComponent {
    pyramideSanitaire: IPyramideSanitaire;

    constructor(
        protected pyramideSanitaireService: PyramideSanitaireService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.pyramideSanitaireService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'pyramideSanitaireListModification',
                content: 'Deleted an pyramideSanitaire'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-pyramide-sanitaire-delete-popup',
    template: ''
})
export class PyramideSanitaireDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ pyramideSanitaire }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(PyramideSanitaireDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.pyramideSanitaire = pyramideSanitaire;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/pyramide-sanitaire', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/pyramide-sanitaire', { outlets: { popup: null } }]);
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
