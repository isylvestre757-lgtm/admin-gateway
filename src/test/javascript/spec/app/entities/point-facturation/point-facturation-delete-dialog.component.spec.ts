/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { PointFacturationDeleteDialogComponent } from 'app/entities/point-facturation/point-facturation-delete-dialog.component';
import { PointFacturationService } from 'app/entities/point-facturation/point-facturation.service';

describe('Component Tests', () => {
    describe('PointFacturation Management Delete Component', () => {
        let comp: PointFacturationDeleteDialogComponent;
        let fixture: ComponentFixture<PointFacturationDeleteDialogComponent>;
        let service: PointFacturationService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [PointFacturationDeleteDialogComponent]
            })
                .overrideTemplate(PointFacturationDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PointFacturationDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PointFacturationService);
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
