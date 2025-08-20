/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { FonctionnaliteDeleteDialogComponent } from 'app/entities/fonctionnalite/fonctionnalite-delete-dialog.component';
import { FonctionnaliteService } from 'app/entities/fonctionnalite/fonctionnalite.service';

describe('Component Tests', () => {
    describe('Fonctionnalite Management Delete Component', () => {
        let comp: FonctionnaliteDeleteDialogComponent;
        let fixture: ComponentFixture<FonctionnaliteDeleteDialogComponent>;
        let service: FonctionnaliteService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [FonctionnaliteDeleteDialogComponent]
            })
                .overrideTemplate(FonctionnaliteDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(FonctionnaliteDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(FonctionnaliteService);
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
