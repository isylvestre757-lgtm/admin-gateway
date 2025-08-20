import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IParametrage } from 'app/shared/model/parametrage.model';
import { ParametrageService } from './parametrage.service';

@Component({
    selector: 'jhi-parametrage-delete-dialog',
    templateUrl: './parametrage-delete-dialog.component.html'
})
export class ParametrageDeleteDialogComponent {
    parametrage: IParametrage;

    constructor(
        protected parametrageService: ParametrageService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.parametrageService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'parametrageListModification',
                content: 'Deleted an parametrage'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-parametrage-delete-popup',
    template: ''
})
export class ParametrageDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ parametrage }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(ParametrageDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.parametrage = parametrage;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/parametrage', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/parametrage', { outlets: { popup: null } }]);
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
