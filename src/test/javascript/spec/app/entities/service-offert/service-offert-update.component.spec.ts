/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ServiceOffertUpdateComponent } from 'app/entities/service-offert/service-offert-update.component';
import { ServiceOffertService } from 'app/entities/service-offert/service-offert.service';
import { ServiceOffert } from 'app/shared/model/service-offert.model';

describe('Component Tests', () => {
    describe('ServiceOffert Management Update Component', () => {
        let comp: ServiceOffertUpdateComponent;
        let fixture: ComponentFixture<ServiceOffertUpdateComponent>;
        let service: ServiceOffertService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ServiceOffertUpdateComponent]
            })
                .overrideTemplate(ServiceOffertUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(ServiceOffertUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(ServiceOffertService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new ServiceOffert(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.serviceOffert = entity;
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
                    const entity = new ServiceOffert();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.serviceOffert = entity;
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
