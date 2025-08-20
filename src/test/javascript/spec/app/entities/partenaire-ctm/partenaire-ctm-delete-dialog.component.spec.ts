/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { PartenaireCtmDeleteDialogComponent } from 'app/entities/partenaire-ctm/partenaire-ctm-delete-dialog.component';
import { PartenaireCtmService } from 'app/entities/partenaire-ctm/partenaire-ctm.service';

describe('Component Tests', () => {
    describe('PartenaireCtm Management Delete Component', () => {
        let comp: PartenaireCtmDeleteDialogComponent;
        let fixture: ComponentFixture<PartenaireCtmDeleteDialogComponent>;
        let service: PartenaireCtmService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [PartenaireCtmDeleteDialogComponent]
            })
                .overrideTemplate(PartenaireCtmDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PartenaireCtmDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PartenaireCtmService);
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
