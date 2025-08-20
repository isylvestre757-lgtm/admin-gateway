import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ISchemaComptable } from 'app/shared/model/schema-comptable.model';
import { SchemaComptableService } from './schema-comptable.service';

@Component({
    selector: 'jhi-schema-comptable-delete-dialog',
    templateUrl: './schema-comptable-delete-dialog.component.html'
})
export class SchemaComptableDeleteDialogComponent {
    schemaComptable: ISchemaComptable;

    constructor(
        protected schemaComptableService: SchemaComptableService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.schemaComptableService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'schemaComptableListModification',
                content: 'Suppression du schéma comptable réussie.'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-schema-comptable-delete-popup',
    template: ''
})
export class SchemaComptableDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ schemaComptable }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(SchemaComptableDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.schemaComptable = schemaComptable;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        this.ngbModalRef = null;
                    },
                    reason => {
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
