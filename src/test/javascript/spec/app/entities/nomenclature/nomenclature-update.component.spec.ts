/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { NomenclatureUpdateComponent } from 'app/entities/nomenclature/nomenclature-update.component';
import { NomenclatureService } from 'app/entities/nomenclature/nomenclature.service';
import { Nomenclature } from 'app/shared/model/nomenclature.model';

describe('Component Tests', () => {
    describe('Nomenclature Management Update Component', () => {
        let comp: NomenclatureUpdateComponent;
        let fixture: ComponentFixture<NomenclatureUpdateComponent>;
        let service: NomenclatureService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [NomenclatureUpdateComponent]
            })
                .overrideTemplate(NomenclatureUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(NomenclatureUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(NomenclatureService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new Nomenclature(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.nomenclature = entity;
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
                    const entity = new Nomenclature();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.nomenclature = entity;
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
