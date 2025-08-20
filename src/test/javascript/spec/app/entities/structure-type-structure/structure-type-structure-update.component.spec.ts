/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { StructureTypeStructureUpdateComponent } from 'app/entities/structure-type-structure/structure-type-structure-update.component';
import { StructureTypeStructureService } from 'app/entities/structure-type-structure/structure-type-structure.service';
import { StructureTypeStructure } from 'app/shared/model/structure-type-structure.model';

describe('Component Tests', () => {
    describe('StructureTypeStructure Management Update Component', () => {
        let comp: StructureTypeStructureUpdateComponent;
        let fixture: ComponentFixture<StructureTypeStructureUpdateComponent>;
        let service: StructureTypeStructureService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [StructureTypeStructureUpdateComponent]
            })
                .overrideTemplate(StructureTypeStructureUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(StructureTypeStructureUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(StructureTypeStructureService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new StructureTypeStructure(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.structureTypeStructure = entity;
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
                    const entity = new StructureTypeStructure();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.structureTypeStructure = entity;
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
