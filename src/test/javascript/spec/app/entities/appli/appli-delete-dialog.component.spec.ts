/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { AppliDeleteDialogComponent } from 'app/entities/appli/appli-delete-dialog.component';
import { AppliService } from 'app/entities/appli/appli.service';

describe('Component Tests', () => {
    describe('Appli Management Delete Component', () => {
        let comp: AppliDeleteDialogComponent;
        let fixture: ComponentFixture<AppliDeleteDialogComponent>;
        let service: AppliService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [AppliDeleteDialogComponent]
            })
                .overrideTemplate(AppliDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(AppliDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(AppliService);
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
