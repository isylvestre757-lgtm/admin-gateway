/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { PyramideSanitaireUpdateComponent } from 'app/entities/pyramide-sanitaire/pyramide-sanitaire-update.component';
import { PyramideSanitaireService } from 'app/entities/pyramide-sanitaire/pyramide-sanitaire.service';
import { PyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';

describe('Component Tests', () => {
    describe('PyramideSanitaire Management Update Component', () => {
        let comp: PyramideSanitaireUpdateComponent;
        let fixture: ComponentFixture<PyramideSanitaireUpdateComponent>;
        let service: PyramideSanitaireService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [PyramideSanitaireUpdateComponent]
            })
                .overrideTemplate(PyramideSanitaireUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(PyramideSanitaireUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PyramideSanitaireService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new PyramideSanitaire(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.pyramideSanitaire = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new PyramideSanitaire();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.pyramideSanitaire = entity;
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
