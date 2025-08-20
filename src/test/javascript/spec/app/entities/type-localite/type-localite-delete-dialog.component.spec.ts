/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { TypeLocaliteDeleteDialogComponent } from 'app/entities/type-localite/type-localite-delete-dialog.component';
import { TypeLocaliteService } from 'app/entities/type-localite/type-localite.service';

describe('Component Tests', () => {
    describe('TypeLocalite Management Delete Component', () => {
        let comp: TypeLocaliteDeleteDialogComponent;
        let fixture: ComponentFixture<TypeLocaliteDeleteDialogComponent>;
        let service: TypeLocaliteService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TypeLocaliteDeleteDialogComponent]
            })
                .overrideTemplate(TypeLocaliteDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TypeLocaliteDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TypeLocaliteService);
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
