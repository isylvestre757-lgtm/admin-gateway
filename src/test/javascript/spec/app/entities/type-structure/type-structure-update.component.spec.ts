/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TypeStructureUpdateComponent } from 'app/entities/type-structure/type-structure-update.component';
import { TypeStructureService } from 'app/entities/type-structure/type-structure.service';
import { TypeStructure } from 'app/shared/model/type-structure.model';

describe('Component Tests', () => {
    describe('TypeStructure Management Update Component', () => {
        let comp: TypeStructureUpdateComponent;
        let fixture: ComponentFixture<TypeStructureUpdateComponent>;
        let service: TypeStructureService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TypeStructureUpdateComponent]
            })
                .overrideTemplate(TypeStructureUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(TypeStructureUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TypeStructureService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new TypeStructure(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.typeStructure = entity;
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
                    const entity = new TypeStructure();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.typeStructure = entity;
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
