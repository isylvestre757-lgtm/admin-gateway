/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { PopulationDeleteDialogComponent } from 'app/entities/population/population-delete-dialog.component';
import { PopulationService } from 'app/entities/population/population.service';

describe('Component Tests', () => {
    describe('Population Management Delete Component', () => {
        let comp: PopulationDeleteDialogComponent;
        let fixture: ComponentFixture<PopulationDeleteDialogComponent>;
        let service: PopulationService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [PopulationDeleteDialogComponent]
            })
                .overrideTemplate(PopulationDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PopulationDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PopulationService);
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
