/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ExclusionPrestationUpdateComponent } from 'app/entities/exclusion-prestation/exclusion-prestation-update.component';
import { ExclusionPrestationService } from 'app/entities/exclusion-prestation/exclusion-prestation.service';
import { ExclusionPrestation } from 'app/shared/model/exclusion-prestation.model';

describe('Component Tests', () => {
    describe('ExclusionPrestation Management Update Component', () => {
        let comp: ExclusionPrestationUpdateComponent;
        let fixture: ComponentFixture<ExclusionPrestationUpdateComponent>;
        let service: ExclusionPrestationService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ExclusionPrestationUpdateComponent]
            })
                .overrideTemplate(ExclusionPrestationUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(ExclusionPrestationUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(ExclusionPrestationService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new ExclusionPrestation(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.exclusionPrestation = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new ExclusionPrestation();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.exclusionPrestation = entity;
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
