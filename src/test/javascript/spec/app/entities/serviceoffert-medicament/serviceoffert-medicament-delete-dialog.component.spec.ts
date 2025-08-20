/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { ServiceoffertMedicamentDeleteDialogComponent } from 'app/entities/serviceoffert-medicament/serviceoffert-medicament-delete-dialog.component';
import { ServiceoffertMedicamentService } from 'app/entities/serviceoffert-medicament/serviceoffert-medicament.service';

describe('Component Tests', () => {
    describe('ServiceoffertMedicament Management Delete Component', () => {
        let comp: ServiceoffertMedicamentDeleteDialogComponent;
        let fixture: ComponentFixture<ServiceoffertMedicamentDeleteDialogComponent>;
        let service: ServiceoffertMedicamentService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ServiceoffertMedicamentDeleteDialogComponent]
            })
                .overrideTemplate(ServiceoffertMedicamentDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ServiceoffertMedicamentDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(ServiceoffertMedicamentService);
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
