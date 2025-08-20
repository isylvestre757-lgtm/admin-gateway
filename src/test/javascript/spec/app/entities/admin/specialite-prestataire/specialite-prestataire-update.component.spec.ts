/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../../test.module';
import { SpecialitePrestataireUpdateComponent } from 'app/entities/admin/specialite-prestataire/specialite-prestataire-update.component';
import { SpecialitePrestataireService } from 'app/entities/admin/specialite-prestataire/specialite-prestataire.service';
import { SpecialitePrestataire } from 'app/shared/model/admin/specialite-prestataire.model';

describe('Component Tests', () => {
    describe('SpecialitePrestataire Management Update Component', () => {
        let comp: SpecialitePrestataireUpdateComponent;
        let fixture: ComponentFixture<SpecialitePrestataireUpdateComponent>;
        let service: SpecialitePrestataireService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [SpecialitePrestataireUpdateComponent]
            })
                .overrideTemplate(SpecialitePrestataireUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(SpecialitePrestataireUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(SpecialitePrestataireService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new SpecialitePrestataire(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.specialitePrestataire = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new SpecialitePrestataire();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.specialitePrestataire = entity;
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
