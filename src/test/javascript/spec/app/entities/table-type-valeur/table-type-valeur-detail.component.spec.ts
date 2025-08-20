/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TableTypeValeurDetailComponent } from 'app/entities/table-type-valeur/table-type-valeur-detail.component';
import { TableTypeValeur } from 'app/shared/model/table-type-valeur.model';

describe('Component Tests', () => {
    describe('TableTypeValeur Management Detail Component', () => {
        let comp: TableTypeValeurDetailComponent;
        let fixture: ComponentFixture<TableTypeValeurDetailComponent>;
        const route = ({ data: of({ tableTypeValeur: new TableTypeValeur(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TableTypeValeurDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(TableTypeValeurDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TableTypeValeurDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.tableTypeValeur).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
