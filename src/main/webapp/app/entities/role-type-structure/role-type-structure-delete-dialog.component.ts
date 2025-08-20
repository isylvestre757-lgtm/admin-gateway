import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IRoleTypeStructure } from 'app/shared/model/role-type-structure.model';
import { RoleTypeStructureService } from './role-type-structure.service';

@Component({
    selector: 'jhi-role-type-structure-delete-dialog',
    templateUrl: './role-type-structure-delete-dialog.component.html'
})
export class RoleTypeStructureDeleteDialogComponent {
    roleTypeStructure: IRoleTypeStructure;

    constructor(
        protected roleTypeStructureService: RoleTypeStructureService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.roleTypeStructureService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'roleTypeStructureListModification',
                content: 'Deleted an roleTypeStructure'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-role-type-structure-delete-popup',
    template: ''
})
export class RoleTypeStructureDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ roleTypeStructure }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(RoleTypeStructureDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.roleTypeStructure = roleTypeStructure;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/role-type-structure', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/role-type-structure', { outlets: { popup: null } }]);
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
