/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ExclusionMedicamentUpdateComponent } from 'app/entities/exclusion-medicament/exclusion-medicament-update.component';
import { ExclusionMedicamentService } from 'app/entities/exclusion-medicament/exclusion-medicament.service';
import { ExclusionMedicament } from 'app/shared/model/exclusion-medicament.model';

describe('Component Tests', () => {
    describe('ExclusionMedicament Management Update Component', () => {
        let comp: ExclusionMedicamentUpdateComponent;
        let fixture: ComponentFixture<ExclusionMedicamentUpdateComponent>;
        let service: ExclusionMedicamentService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ExclusionMedicamentUpdateComponent]
            })
                .overrideTemplate(ExclusionMedicamentUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(ExclusionMedicamentUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(ExclusionMedicamentService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new ExclusionMedicament(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.exclusionMedicament = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new ExclusionMedicament();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.exclusionMedicament = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.create).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));
        });
    });
});
