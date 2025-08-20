/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { ModePaiementDeleteDialogComponent } from 'app/entities/mode-paiement/mode-paiement-delete-dialog.component';
import { ModePaiementService } from 'app/entities/mode-paiement/mode-paiement.service';

describe('Component Tests', () => {
    describe('ModePaiement Management Delete Component', () => {
        let comp: ModePaiementDeleteDialogComponent;
        let fixture: ComponentFixture<ModePaiementDeleteDialogComponent>;
        let service: ModePaiementService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ModePaiementDeleteDialogComponent]
            })
                .overrideTemplate(ModePaiementDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ModePaiementDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(ModePaiementService);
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
