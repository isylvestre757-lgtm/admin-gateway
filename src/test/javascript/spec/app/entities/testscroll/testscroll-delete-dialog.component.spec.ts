/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { TestscrollDeleteDialogComponent } from 'app/entities/testscroll/testscroll-delete-dialog.component';
import { TestscrollService } from 'app/entities/testscroll/testscroll.service';

describe('Component Tests', () => {
    describe('Testscroll Management Delete Component', () => {
        let comp: TestscrollDeleteDialogComponent;
        let fixture: ComponentFixture<TestscrollDeleteDialogComponent>;
        let service: TestscrollService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TestscrollDeleteDialogComponent]
            })
                .overrideTemplate(TestscrollDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TestscrollDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TestscrollService);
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
