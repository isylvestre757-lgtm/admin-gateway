/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { CategorieDepenseUpdateComponent } from 'app/entities/categorie-depense/categorie-depense-update.component';
import { CategorieDepenseService } from 'app/entities/categorie-depense/categorie-depense.service';
import { CategorieDepense } from 'app/shared/model/categorie-depense.model';

describe('Component Tests', () => {
    describe('CategorieDepense Management Update Component', () => {
        let comp: CategorieDepenseUpdateComponent;
        let fixture: ComponentFixture<CategorieDepenseUpdateComponent>;
        let service: CategorieDepenseService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [CategorieDepenseUpdateComponent]
            })
                .overrideTemplate(CategorieDepenseUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(CategorieDepenseUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(CategorieDepenseService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new CategorieDepense(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.categorieDepense = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new CategorieDepense();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.categorieDepense = entity;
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
