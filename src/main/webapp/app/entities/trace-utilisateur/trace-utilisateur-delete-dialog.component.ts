import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITraceUtilisateur } from 'app/shared/model/trace-utilisateur.model';
import { TraceUtilisateurService } from './trace-utilisateur.service';

@Component({
    selector: 'jhi-trace-utilisateur-delete-dialog',
    templateUrl: './trace-utilisateur-delete-dialog.component.html'
})
export class TraceUtilisateurDeleteDialogComponent {
    traceUtilisateur: ITraceUtilisateur;

    constructor(
        protected traceUtilisateurService: TraceUtilisateurService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.traceUtilisateurService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'traceUtilisateurListModification',
                content: 'Deleted an traceUtilisateur'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-trace-utilisateur-delete-popup',
    template: ''
})
export class TraceUtilisateurDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ traceUtilisateur }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TraceUtilisateurDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.traceUtilisateur = traceUtilisateur;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/trace-utilisateur', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/trace-utilisateur', { outlets: { popup: null } }]);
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
