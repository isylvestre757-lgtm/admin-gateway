/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ExclusionServiceUpdateComponent } from 'app/entities/exclusion-service/exclusion-service-update.component';
import { ExclusionServiceService } from 'app/entities/exclusion-service/exclusion-service.service';
import { ExclusionService } from 'app/shared/model/exclusion-service.model';

describe('Component Tests', () => {
    describe('ExclusionService Management Update Component', () => {
        let comp: ExclusionServiceUpdateComponent;
        let fixture: ComponentFixture<ExclusionServiceUpdateComponent>;
        let service: ExclusionServiceService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ExclusionServiceUpdateComponent]
            })
                .overrideTemplate(ExclusionServiceUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(ExclusionServiceUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(ExclusionServiceService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new ExclusionService(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.exclusionService = entity;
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
                    const entity = new ExclusionService();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.exclusionService = entity;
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
