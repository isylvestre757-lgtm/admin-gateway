import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITypeLocalite } from 'app/shared/model/type-localite.model';
import { TypeLocaliteService } from './type-localite.service';

@Component({
    selector: 'jhi-type-localite-delete-dialog',
    templateUrl: './type-localite-delete-dialog.component.html'
})
export class TypeLocaliteDeleteDialogComponent {
    typeLocalite: ITypeLocalite;

    constructor(
        protected typeLocaliteService: TypeLocaliteService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.typeLocaliteService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'typeLocaliteListModification',
                content: 'Deleted an typeLocalite'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-type-localite-delete-popup',
    template: ''
})
export class TypeLocaliteDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeLocalite }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TypeLocaliteDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.typeLocalite = typeLocalite;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/type-localite', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/type-localite', { outlets: { popup: null } }]);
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
