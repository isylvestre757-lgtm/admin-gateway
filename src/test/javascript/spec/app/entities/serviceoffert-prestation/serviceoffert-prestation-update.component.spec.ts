/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ServiceoffertPrestationUpdateComponent } from 'app/entities/serviceoffert-prestation/serviceoffert-prestation-update.component';
import { ServiceoffertPrestationService } from 'app/entities/serviceoffert-prestation/serviceoffert-prestation.service';
import { ServiceoffertPrestation } from 'app/shared/model/serviceoffert-prestation.model';

describe('Component Tests', () => {
    describe('ServiceoffertPrestation Management Update Component', () => {
        let comp: ServiceoffertPrestationUpdateComponent;
        let fixture: ComponentFixture<ServiceoffertPrestationUpdateComponent>;
        let service: ServiceoffertPrestationService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ServiceoffertPrestationUpdateComponent]
            })
                .overrideTemplate(ServiceoffertPrestationUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(ServiceoffertPrestationUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(ServiceoffertPrestationService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new ServiceoffertPrestation(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.serviceoffertPrestation = entity;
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
                    const entity = new ServiceoffertPrestation();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.serviceoffertPrestation = entity;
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
