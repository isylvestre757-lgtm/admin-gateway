/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { PopulationUpdateComponent } from 'app/entities/population/population-update.component';
import { PopulationService } from 'app/entities/population/population.service';
import { Population } from 'app/shared/model/population.model';

describe('Component Tests', () => {
    describe('Population Management Update Component', () => {
        let comp: PopulationUpdateComponent;
        let fixture: ComponentFixture<PopulationUpdateComponent>;
        let service: PopulationService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [PopulationUpdateComponent]
            })
                .overrideTemplate(PopulationUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(PopulationUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PopulationService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new Population(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.population = entity;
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
                    const entity = new Population();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.population = entity;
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
