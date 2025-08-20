/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { ParametrageStructureDeleteDialogComponent } from 'app/entities/parametrage-structure/parametrage-structure-delete-dialog.component';
import { ParametrageStructureService } from 'app/entities/parametrage-structure/parametrage-structure.service';

describe('Component Tests', () => {
    describe('ParametrageStructure Management Delete Component', () => {
        let comp: ParametrageStructureDeleteDialogComponent;
        let fixture: ComponentFixture<ParametrageStructureDeleteDialogComponent>;
        let service: ParametrageStructureService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ParametrageStructureDeleteDialogComponent]
            })
                .overrideTemplate(ParametrageStructureDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ParametrageStructureDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(ParametrageStructureService);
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
