import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITypeArreteCaisse } from 'app/shared/model/type-arrete-caisse.model';
import { TypeArreteCaisseService } from './type-arrete-caisse.service';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-type-arrete-caisse-delete-dialog',
    templateUrl: './type-arrete-caisse-delete-dialog.component.html'
})
export class TypeArreteCaisseDeleteDialogComponent {
    typeArreteCaisse: ITypeArreteCaisse;

    constructor(
        protected typeArreteCaisseService: TypeArreteCaisseService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.typeArreteCaisseService.delete(id).subscribe(
            (response: HttpResponse<any>) => {
                this.eventManager.broadcast({
                    name: 'typeArreteCaisseListModification',
                    content: 'Suppression du type arrêté de caisse réussie.'
                });
                this.activeModal.dismiss(true);
            },
            (res: HttpErrorResponse) => {
                this.eventManager.broadcast({
                    name: 'typeArreteCaisseListModification',
                    content: 'Impossible de supprimer ce type arrêté de caisse.'
                });
                this.activeModal.dismiss(true);
            }
        );
    }
}

@Component({
    selector: 'jhi-type-arrete-caisse-delete-popup',
    template: ''
})
export class TypeArreteCaisseDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeArreteCaisse }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TypeArreteCaisseDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.typeArreteCaisse = typeArreteCaisse;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate([{ outlets: { popup: null } }, { replaceUrl: true, queryParamsHandling: 'merge' }]);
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
