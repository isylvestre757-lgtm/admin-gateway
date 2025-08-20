/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { TypeBeneficiaireDeleteDialogComponent } from 'app/entities/type-beneficiaire/type-beneficiaire-delete-dialog.component';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/type-beneficiaire.service';

describe('Component Tests', () => {
    describe('TypeBeneficiaire Management Delete Component', () => {
        let comp: TypeBeneficiaireDeleteDialogComponent;
        let fixture: ComponentFixture<TypeBeneficiaireDeleteDialogComponent>;
        let service: TypeBeneficiaireService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TypeBeneficiaireDeleteDialogComponent]
            })
                .overrideTemplate(TypeBeneficiaireDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TypeBeneficiaireDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TypeBeneficiaireService);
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
