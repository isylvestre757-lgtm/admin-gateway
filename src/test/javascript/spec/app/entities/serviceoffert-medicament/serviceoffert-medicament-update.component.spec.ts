/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ServiceoffertMedicamentUpdateComponent } from 'app/entities/serviceoffert-medicament/serviceoffert-medicament-update.component';
import { ServiceoffertMedicamentService } from 'app/entities/serviceoffert-medicament/serviceoffert-medicament.service';
import { ServiceoffertMedicament } from 'app/shared/model/serviceoffert-medicament.model';

describe('Component Tests', () => {
    describe('ServiceoffertMedicament Management Update Component', () => {
        let comp: ServiceoffertMedicamentUpdateComponent;
        let fixture: ComponentFixture<ServiceoffertMedicamentUpdateComponent>;
        let service: ServiceoffertMedicamentService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ServiceoffertMedicamentUpdateComponent]
            })
                .overrideTemplate(ServiceoffertMedicamentUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(ServiceoffertMedicamentUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(ServiceoffertMedicamentService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new ServiceoffertMedicament(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.serviceoffertMedicament = entity;
                    // WHEN
                    comp.save();
                    tick(); // simulate async

                    // THEN
                    expect(service.update).toHaveBeenCalledWith(entity);
                    expect(comp.isSaving).toEqual(false);
                })
            );

            it(
                'Should call create service on save for new entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new ServiceoffertMedicament();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.serviceoffertMedicament = entity;
                    // WHEN
                    comp.save();
                    tick(); // simulate async

                    // THEN
                    expect(service.create).toHaveBeenCalledWith(entity);
                    expect(comp.isSaving).toEqual(false);
                })
            );
        });
    });
});
