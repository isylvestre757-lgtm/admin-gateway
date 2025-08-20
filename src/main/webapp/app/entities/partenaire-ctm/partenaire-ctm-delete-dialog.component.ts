import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IPartenaireCtm } from 'app/shared/model/partenaire-ctm.model';
import { PartenaireCtmService } from './partenaire-ctm.service';
import { HttpResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-partenaire-ctm-delete-dialog',
    templateUrl: './partenaire-ctm-delete-dialog.component.html'
})
export class PartenaireCtmDeleteDialogComponent {
    partenaireCtm: IPartenaireCtm;

    constructor(
        protected partenaireCtmService: PartenaireCtmService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.partenaireCtmService.delete(id).subscribe((res: HttpResponse<any>) => {
            this.eventManager.broadcast({
                name: 'partenaireCtmListModification',
                content: 'Suppression du partenaire CTM réussie.'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-partenaire-ctm-delete-popup',
    template: ''
})
export class PartenaireCtmDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ partenaireCtm }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(PartenaireCtmDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.partenaireCtm = partenaireCtm;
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
