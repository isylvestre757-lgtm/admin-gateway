/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { StructureTypeStructureDeleteDialogComponent } from 'app/entities/structure-type-structure/structure-type-structure-delete-dialog.component';
import { StructureTypeStructureService } from 'app/entities/structure-type-structure/structure-type-structure.service';

describe('Component Tests', () => {
    describe('StructureTypeStructure Management Delete Component', () => {
        let comp: StructureTypeStructureDeleteDialogComponent;
        let fixture: ComponentFixture<StructureTypeStructureDeleteDialogComponent>;
        let service: StructureTypeStructureService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [StructureTypeStructureDeleteDialogComponent]
            })
                .overrideTemplate(StructureTypeStructureDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(StructureTypeStructureDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(StructureTypeStructureService);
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
