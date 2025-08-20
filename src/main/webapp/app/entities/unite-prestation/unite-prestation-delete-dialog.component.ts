import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';
import { UnitePrestationService } from './unite-prestation.service';
import { HttpResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-unite-prestation-delete-dialog',
    templateUrl: './unite-prestation-delete-dialog.component.html'
})
export class UnitePrestationDeleteDialogComponent {
    unitePrestation: IUnitePrestation;

    constructor(
        protected unitePrestationService: UnitePrestationService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.unitePrestationService.delete(id).subscribe((res: HttpResponse<any>) => {
            this.eventManager.broadcast({
                name: 'unitePrestationListModification',
                content: 'Suppression du unite Prestation réussie.'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-unite-prestation-delete-popup',
    template: ''
})
export class UnitePrestationDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ unitePrestation }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(UnitePrestationDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.unitePrestation = unitePrestation;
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
