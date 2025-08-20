import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITestscroll } from 'app/shared/model/testscroll.model';
import { TestscrollService } from './testscroll.service';

@Component({
    selector: 'jhi-testscroll-delete-dialog',
    templateUrl: './testscroll-delete-dialog.component.html'
})
export class TestscrollDeleteDialogComponent {
    testscroll: ITestscroll;

    constructor(
        protected testscrollService: TestscrollService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.testscrollService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'testscrollListModification',
                content: 'Deleted an testscroll'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-testscroll-delete-popup',
    template: ''
})
export class TestscrollDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ testscroll }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TestscrollDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
                this.ngbModalRef.componentInstance.testscroll = testscroll;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/testscroll', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/testscroll', { outlets: { popup: null } }]);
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
