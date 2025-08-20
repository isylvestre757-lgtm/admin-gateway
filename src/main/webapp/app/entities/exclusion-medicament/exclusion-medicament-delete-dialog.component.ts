import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IExclusionMedicament } from 'app/shared/model/exclusion-medicament.model';
import { ExclusionMedicamentService } from './exclusion-medicament.service';

@Component({
    selector: 'jhi-exclusion-medicament-delete-dialog',
    templateUrl: './exclusion-medicament-delete-dialog.component.html'
})
export class ExclusionMedicamentDeleteDialogComponent {
    exclusionMedicament: IExclusionMedicament;

    constructor(
        protected exclusionMedicamentService: ExclusionMedicamentService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.exclusionMedicamentService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'exclusionMedicamentListModification',
                content: 'Deleted an exclusionMedicament'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-exclusion-medicament-delete-popup',
    template: ''
})
export class ExclusionMedicamentDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ exclusionMedicament }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(ExclusionMedicamentDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.exclusionMedicament = exclusionMedicament;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/exclusion-medicament', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/exclusion-medicament', { outlets: { popup: null } }]);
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
