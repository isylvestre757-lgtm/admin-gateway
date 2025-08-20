/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ParametrageUpdateComponent } from 'app/entities/parametrage/parametrage-update.component';
import { ParametrageService } from 'app/entities/parametrage/parametrage.service';
import { Parametrage } from 'app/shared/model/parametrage.model';

describe('Component Tests', () => {
    describe('Parametrage Management Update Component', () => {
        let comp: ParametrageUpdateComponent;
        let fixture: ComponentFixture<ParametrageUpdateComponent>;
        let service: ParametrageService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ParametrageUpdateComponent]
            })
                .overrideTemplate(ParametrageUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(ParametrageUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(ParametrageService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new Parametrage(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.parametrage = entity;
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
                    const entity = new Parametrage();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.parametrage = entity;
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
