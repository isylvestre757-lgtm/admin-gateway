/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { CategorieOperationUpdateComponent } from 'app/entities/categorie-operation/categorie-operation-update.component';
import { CategorieOperationService } from 'app/entities/categorie-operation/categorie-operation.service';
import { CategorieOperation } from 'app/shared/model/categorie-operation.model';

describe('Component Tests', () => {
    describe('CategorieOperation Management Update Component', () => {
        let comp: CategorieOperationUpdateComponent;
        let fixture: ComponentFixture<CategorieOperationUpdateComponent>;
        let service: CategorieOperationService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [CategorieOperationUpdateComponent]
            })
                .overrideTemplate(CategorieOperationUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(CategorieOperationUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(CategorieOperationService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new CategorieOperation(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.categorieOperation = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new CategorieOperation();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.categorieOperation = entity;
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
