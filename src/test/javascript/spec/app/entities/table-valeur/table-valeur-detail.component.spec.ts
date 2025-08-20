/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TableValeurDetailComponent } from 'app/entities/table-valeur/table-valeur-detail.component';
import { TableValeur } from 'app/shared/model/table-valeur.model';

describe('Component Tests', () => {
    describe('TableValeur Management Detail Component', () => {
        let comp: TableValeurDetailComponent;
        let fixture: ComponentFixture<TableValeurDetailComponent>;
        const route = ({ data: of({ tableValeur: new TableValeur(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TableValeurDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(TableValeurDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TableValeurDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.tableValeur).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
