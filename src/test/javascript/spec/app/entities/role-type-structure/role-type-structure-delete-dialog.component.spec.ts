/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { RoleTypeStructureDeleteDialogComponent } from 'app/entities/role-type-structure/role-type-structure-delete-dialog.component';
import { RoleTypeStructureService } from 'app/entities/role-type-structure/role-type-structure.service';

describe('Component Tests', () => {
    describe('RoleTypeStructure Management Delete Component', () => {
        let comp: RoleTypeStructureDeleteDialogComponent;
        let fixture: ComponentFixture<RoleTypeStructureDeleteDialogComponent>;
        let service: RoleTypeStructureService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [RoleTypeStructureDeleteDialogComponent]
            })
                .overrideTemplate(RoleTypeStructureDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(RoleTypeStructureDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(RoleTypeStructureService);
            mockEventManager = fixture.debugElement.injector.get(JhiEventManager);
            mockActiveModal = fixture.debugElement.injector.get(NgbActiveModal);
        });

        describe('confirmDelete', () => {
            it('Should call delete service on confirmDelete', inject(
                [],
                fakeAsync(() => {
                    // GIVEN
                    spyOn(service, 'delete').and.returnValue(of({}));

                    // WHEN
                    comp.confirmDelete(123);
                    tick();

                    // THEN
                    expect(service.delete).toHaveBeenCalledWith(123);
                    expect(mockActiveModal.dismissSpy).toHaveBeenCalled();
                    expect(mockEventManager.broadcastSpy).toHaveBeenCalled();
                })
            ));
        });
    });
});
