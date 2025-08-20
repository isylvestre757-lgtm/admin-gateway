/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../../test.module';
import { SpecialitePrestataireDeleteDialogComponent } from 'app/entities/admin/specialite-prestataire/specialite-prestataire-delete-dialog.component';
import { SpecialitePrestataireService } from 'app/entities/admin/specialite-prestataire/specialite-prestataire.service';

describe('Component Tests', () => {
    describe('SpecialitePrestataire Management Delete Component', () => {
        let comp: SpecialitePrestataireDeleteDialogComponent;
        let fixture: ComponentFixture<SpecialitePrestataireDeleteDialogComponent>;
        let service: SpecialitePrestataireService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [SpecialitePrestataireDeleteDialogComponent]
            })
                .overrideTemplate(SpecialitePrestataireDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(SpecialitePrestataireDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(SpecialitePrestataireService);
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
