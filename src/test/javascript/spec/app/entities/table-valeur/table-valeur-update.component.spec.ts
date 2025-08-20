/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TableValeurUpdateComponent } from 'app/entities/table-valeur/table-valeur-update.component';
import { TableValeurService } from 'app/entities/table-valeur/table-valeur.service';
import { TableValeur } from 'app/shared/model/table-valeur.model';

describe('Component Tests', () => {
    describe('TableValeur Management Update Component', () => {
        let comp: TableValeurUpdateComponent;
        let fixture: ComponentFixture<TableValeurUpdateComponent>;
        let service: TableValeurService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TableValeurUpdateComponent]
            })
                .overrideTemplate(TableValeurUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(TableValeurUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TableValeurService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new TableValeur(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.tableValeur = entity;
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
                    const entity = new TableValeur();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.tableValeur = entity;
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
