/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ParametrageStructureUpdateComponent } from 'app/entities/parametrage-structure/parametrage-structure-update.component';
import { ParametrageStructureService } from 'app/entities/parametrage-structure/parametrage-structure.service';
import { ParametrageStructure } from 'app/shared/model/parametrage-structure.model';

describe('Component Tests', () => {
    describe('ParametrageStructure Management Update Component', () => {
        let comp: ParametrageStructureUpdateComponent;
        let fixture: ComponentFixture<ParametrageStructureUpdateComponent>;
        let service: ParametrageStructureService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ParametrageStructureUpdateComponent]
            })
                .overrideTemplate(ParametrageStructureUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(ParametrageStructureUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(ParametrageStructureService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new ParametrageStructure(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.parametrageStructure = entity;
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
                    const entity = new ParametrageStructure();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.parametrageStructure = entity;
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
