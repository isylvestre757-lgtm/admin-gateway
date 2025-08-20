/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { AdmingatewayTestModule } from '../../../test.module';
import { TableValeurDeleteDialogComponent } from 'app/entities/table-valeur/table-valeur-delete-dialog.component';
import { TableValeurService } from 'app/entities/table-valeur/table-valeur.service';

describe('Component Tests', () => {
    describe('TableValeur Management Delete Component', () => {
        let comp: TableValeurDeleteDialogComponent;
        let fixture: ComponentFixture<TableValeurDeleteDialogComponent>;
        let service: TableValeurService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TableValeurDeleteDialogComponent]
            })
                .overrideTemplate(TableValeurDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TableValeurDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TableValeurService);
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
