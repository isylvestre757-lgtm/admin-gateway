/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TableTypeValeurUpdateComponent } from 'app/entities/table-type-valeur/table-type-valeur-update.component';
import { TableTypeValeurService } from 'app/entities/table-type-valeur/table-type-valeur.service';
import { TableTypeValeur } from 'app/shared/model/table-type-valeur.model';

describe('Component Tests', () => {
    describe('TableTypeValeur Management Update Component', () => {
        let comp: TableTypeValeurUpdateComponent;
        let fixture: ComponentFixture<TableTypeValeurUpdateComponent>;
        let service: TableTypeValeurService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TableTypeValeurUpdateComponent]
            })
                .overrideTemplate(TableTypeValeurUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(TableTypeValeurUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TableTypeValeurService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new TableTypeValeur(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.tableTypeValeur = entity;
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
                    const entity = new TableTypeValeur();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.tableTypeValeur = entity;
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
