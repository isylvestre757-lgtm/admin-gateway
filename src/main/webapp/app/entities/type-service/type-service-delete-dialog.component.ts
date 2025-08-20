import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITypeService } from 'app/shared/model/type-service.model';
import { TypeServiceService } from './type-service.service';
import { HttpResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-type-service-delete-dialog',
    templateUrl: './type-service-delete-dialog.component.html'
})
export class TypeServiceDeleteDialogComponent {
    typeService: ITypeService;

    constructor(
        protected typeServiceService: TypeServiceService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.typeServiceService.delete(id).subscribe((res: HttpResponse<any>) => {
            this.eventManager.broadcast({
                name: 'typeServiceListModification',
                content: 'Suppression du type de service réussie.'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-type-service-delete-popup',
    template: ''
})
export class TypeServiceDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeService }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TypeServiceDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.typeService = typeService;
                this.ngbModalRef.result.then(
                    result => {
                        // this.router.navigate(['/type-service', { outlets: { popup: null } }]);
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        this.ngbModalRef = null;
                    },
                    reason => {
                        // this.router.navigate(['/type-service', { outlets: { popup: null } }]);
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
