/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TypeLocaliteUpdateComponent } from 'app/entities/type-localite/type-localite-update.component';
import { TypeLocaliteService } from 'app/entities/type-localite/type-localite.service';
import { TypeLocalite } from 'app/shared/model/type-localite.model';

describe('Component Tests', () => {
    describe('TypeLocalite Management Update Component', () => {
        let comp: TypeLocaliteUpdateComponent;
        let fixture: ComponentFixture<TypeLocaliteUpdateComponent>;
        let service: TypeLocaliteService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TypeLocaliteUpdateComponent]
            })
                .overrideTemplate(TypeLocaliteUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(TypeLocaliteUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TypeLocaliteService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new TypeLocalite(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.typeLocalite = entity;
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
                    const entity = new TypeLocalite();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.typeLocalite = entity;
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
