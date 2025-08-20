/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { TableTypeValeurDeleteDialogComponent } from 'app/entities/table-type-valeur/table-type-valeur-delete-dialog.component';
import { TableTypeValeurService } from 'app/entities/table-type-valeur/table-type-valeur.service';

describe('Component Tests', () => {
    describe('TableTypeValeur Management Delete Component', () => {
        let comp: TableTypeValeurDeleteDialogComponent;
        let fixture: ComponentFixture<TableTypeValeurDeleteDialogComponent>;
        let service: TableTypeValeurService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TableTypeValeurDeleteDialogComponent]
            })
                .overrideTemplate(TableTypeValeurDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TableTypeValeurDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TableTypeValeurService);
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
