import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { TableValeurService } from './table-valeur.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-table-valeur-delete-dialog',
    templateUrl: './table-valeur-delete-dialog.component.html'
})
export class TableValeurDeleteDialogComponent {
    tableValeur: ITableValeur;

    constructor(
        protected tableValeurService: TableValeurService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.tableValeurService.delete(id).subscribe(
            (res: HttpResponse<any>) => {
                this.eventManager.broadcast({
                    name: 'tableValeurListModification',
                    content: 'Suppression de la table Valeur réussie.'
                });
                this.activeModal.dismiss(true);
            },
            (res: HttpErrorResponse) => {
                this.eventManager.broadcast({
                    name: 'tableValeurListModification',
                    content: 'impossible de supprimer table Valeur.'
                });
                this.activeModal.dismiss(true);
            }
        );
    }
}

@Component({
    selector: 'jhi-table-valeur-delete-popup',
    template: ''
})
export class TableValeurDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ tableValeur }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TableValeurDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.tableValeur = tableValeur;
                this.ngbModalRef.result.then(
                    result => {
                        // this.router.navigate(['/table-valeur', { outlets: { popup: null } }]);
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        this.ngbModalRef = null;
                    },
                    reason => {
                        // this.router.navigate(['/table-valeur', { outlets: { popup: null } }]);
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
