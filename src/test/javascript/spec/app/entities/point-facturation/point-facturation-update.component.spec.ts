/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { PointFacturationUpdateComponent } from 'app/entities/point-facturation/point-facturation-update.component';
import { PointFacturationService } from 'app/entities/point-facturation/point-facturation.service';
import { PointFacturation } from 'app/shared/model/point-facturation.model';

describe('Component Tests', () => {
    describe('PointFacturation Management Update Component', () => {
        let comp: PointFacturationUpdateComponent;
        let fixture: ComponentFixture<PointFacturationUpdateComponent>;
        let service: PointFacturationService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [PointFacturationUpdateComponent]
            })
                .overrideTemplate(PointFacturationUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(PointFacturationUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PointFacturationService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new PointFacturation(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.pointFacturation = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new PointFacturation();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.pointFacturation = entity;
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
