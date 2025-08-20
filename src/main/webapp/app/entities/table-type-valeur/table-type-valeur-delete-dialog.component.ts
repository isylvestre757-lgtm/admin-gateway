import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITableTypeValeur } from 'app/shared/model/table-type-valeur.model';
import { TableTypeValeurService } from './table-type-valeur.service';
import { HttpResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-table-type-valeur-delete-dialog',
    templateUrl: './table-type-valeur-delete-dialog.component.html'
})
export class TableTypeValeurDeleteDialogComponent {
    tableTypeValeur: ITableTypeValeur;

    constructor(
        protected tableTypeValeurService: TableTypeValeurService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.tableTypeValeurService.delete(id).subscribe((res: HttpResponse<any>) => {
            this.eventManager.broadcast({
                name: 'tableTypeValeurListModification',
                content: 'Suppression de la table type valeur réussie.'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-table-type-valeur-delete-popup',
    template: ''
})
export class TableTypeValeurDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ tableTypeValeur }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TableTypeValeurDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.tableTypeValeur = tableTypeValeur;
                this.ngbModalRef.result.then(
                    result => {
                        // this.router.navigate(['/table-type-valeur', { outlets: { popup: null } }]);
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        this.ngbModalRef = null;
                    },
                    reason => {
                        // this.router.navigate(['/table-type-valeur', { outlets: { popup: null } }]);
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
