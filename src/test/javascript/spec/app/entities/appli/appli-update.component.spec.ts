/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { AppliUpdateComponent } from 'app/entities/appli/appli-update.component';
import { AppliService } from 'app/entities/appli/appli.service';
import { Appli } from 'app/shared/model/appli.model';

describe('Component Tests', () => {
    describe('Appli Management Update Component', () => {
        let comp: AppliUpdateComponent;
        let fixture: ComponentFixture<AppliUpdateComponent>;
        let service: AppliService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [AppliUpdateComponent]
            })
                .overrideTemplate(AppliUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(AppliUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(AppliService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new Appli(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.appli = entity;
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
                    const entity = new Appli();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.appli = entity;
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
