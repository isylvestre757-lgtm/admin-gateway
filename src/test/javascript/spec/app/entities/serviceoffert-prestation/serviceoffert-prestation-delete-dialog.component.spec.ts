/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { ServiceoffertPrestationDeleteDialogComponent } from 'app/entities/serviceoffert-prestation/serviceoffert-prestation-delete-dialog.component';
import { ServiceoffertPrestationService } from 'app/entities/serviceoffert-prestation/serviceoffert-prestation.service';

describe('Component Tests', () => {
    describe('ServiceoffertPrestation Management Delete Component', () => {
        let comp: ServiceoffertPrestationDeleteDialogComponent;
        let fixture: ComponentFixture<ServiceoffertPrestationDeleteDialogComponent>;
        let service: ServiceoffertPrestationService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ServiceoffertPrestationDeleteDialogComponent]
            })
                .overrideTemplate(ServiceoffertPrestationDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ServiceoffertPrestationDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(ServiceoffertPrestationService);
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
