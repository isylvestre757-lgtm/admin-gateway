/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { NomenclatureDeleteDialogComponent } from 'app/entities/nomenclature/nomenclature-delete-dialog.component';
import { NomenclatureService } from 'app/entities/nomenclature/nomenclature.service';

describe('Component Tests', () => {
    describe('Nomenclature Management Delete Component', () => {
        let comp: NomenclatureDeleteDialogComponent;
        let fixture: ComponentFixture<NomenclatureDeleteDialogComponent>;
        let service: NomenclatureService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [NomenclatureDeleteDialogComponent]
            })
                .overrideTemplate(NomenclatureDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(NomenclatureDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(NomenclatureService);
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
