/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { CategorieOperationDeleteDialogComponent } from 'app/entities/categorie-operation/categorie-operation-delete-dialog.component';
import { CategorieOperationService } from 'app/entities/categorie-operation/categorie-operation.service';

describe('Component Tests', () => {
    describe('CategorieOperation Management Delete Component', () => {
        let comp: CategorieOperationDeleteDialogComponent;
        let fixture: ComponentFixture<CategorieOperationDeleteDialogComponent>;
        let service: CategorieOperationService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [CategorieOperationDeleteDialogComponent]
            })
                .overrideTemplate(CategorieOperationDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(CategorieOperationDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(CategorieOperationService);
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
