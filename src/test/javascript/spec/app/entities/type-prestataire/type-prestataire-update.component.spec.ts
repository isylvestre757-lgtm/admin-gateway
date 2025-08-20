/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TypePrestataireUpdateComponent } from 'app/entities/type-prestataire/type-prestataire-update.component';
import { TypePrestataireService } from 'app/entities/type-prestataire/type-prestataire.service';
import { TypePrestataire } from 'app/shared/model/type-prestataire.model';

describe('Component Tests', () => {
    describe('TypePrestataire Management Update Component', () => {
        let comp: TypePrestataireUpdateComponent;
        let fixture: ComponentFixture<TypePrestataireUpdateComponent>;
        let service: TypePrestataireService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TypePrestataireUpdateComponent]
            })
                .overrideTemplate(TypePrestataireUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(TypePrestataireUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TypePrestataireService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new TypePrestataire(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.typePrestataire = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new TypePrestataire();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.typePrestataire = entity;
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
