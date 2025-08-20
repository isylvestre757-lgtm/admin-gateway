import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IParametrageStructure } from 'app/shared/model/parametrage-structure.model';
import { ParametrageStructureService } from './parametrage-structure.service';

@Component({
    selector: 'jhi-parametrage-structure-delete-dialog',
    templateUrl: './parametrage-structure-delete-dialog.component.html'
})
export class ParametrageStructureDeleteDialogComponent {
    parametrageStructure: IParametrageStructure;

    constructor(
        protected parametrageStructureService: ParametrageStructureService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.parametrageStructureService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'parametrageStructureListModification',
                content: 'Deleted an parametrageStructure'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-parametrage-structure-delete-popup',
    template: ''
})
export class ParametrageStructureDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ parametrageStructure }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(ParametrageStructureDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.parametrageStructure = parametrageStructure;
                this.ngbModalRef.result.then(
                    result => {
                        // this.router.navigate(['/parametrage-structure', { outlets: { popup: null } }]);
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        this.ngbModalRef = null;
                    },
                    reason => {
                        // this.router.navigate(['/parametrage-structure', { outlets: { popup: null } }]);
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
