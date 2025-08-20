import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IPopulation } from 'app/shared/model/population.model';
import { PopulationService } from './population.service';

@Component({
    selector: 'jhi-population-delete-dialog',
    templateUrl: './population-delete-dialog.component.html'
})
export class PopulationDeleteDialogComponent {
    population: IPopulation;

    constructor(
        protected populationService: PopulationService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.populationService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'populationListModification',
                content: 'Deleted an population'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-population-delete-popup',
    template: ''
})
export class PopulationDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ population }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(PopulationDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
                this.ngbModalRef.componentInstance.population = population;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/population', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/population', { outlets: { popup: null } }]);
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
