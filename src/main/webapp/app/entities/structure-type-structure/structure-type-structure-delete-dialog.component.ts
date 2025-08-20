import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { StructureTypeStructureService } from './structure-type-structure.service';

@Component({
    selector: 'jhi-structure-type-structure-delete-dialog',
    templateUrl: './structure-type-structure-delete-dialog.component.html'
})
export class StructureTypeStructureDeleteDialogComponent {
    structureTypeStructure: IStructureTypeStructure;

    constructor(
        protected structureTypeStructureService: StructureTypeStructureService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.structureTypeStructureService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'structureTypeStructureListModification',
                content: 'Deleted an structureTypeStructure'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-structure-type-structure-delete-popup',
    template: ''
})
export class StructureTypeStructureDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ structureTypeStructure }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(StructureTypeStructureDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.structureTypeStructure = structureTypeStructure;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/structure-type-structure', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/structure-type-structure', { outlets: { popup: null } }]);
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
