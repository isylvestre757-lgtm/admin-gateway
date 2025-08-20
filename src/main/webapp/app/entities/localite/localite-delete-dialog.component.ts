import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ILocalite } from 'app/shared/model/localite.model';
import { LocaliteService } from './localite.service';

@Component({
    selector: 'jhi-localite-delete-dialog',
    templateUrl: './localite-delete-dialog.component.html'
})
export class LocaliteDeleteDialogComponent {
    localite: ILocalite;

    constructor(protected localiteService: LocaliteService, public activeModal: NgbActiveModal, protected eventManager: JhiEventManager) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.localiteService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'localiteListModification',
                content: 'Deleted an localite'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-localite-delete-popup',
    template: ''
})
export class LocaliteDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ localite }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(LocaliteDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
                this.ngbModalRef.componentInstance.localite = localite;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/localite', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/localite', { outlets: { popup: null } }]);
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
