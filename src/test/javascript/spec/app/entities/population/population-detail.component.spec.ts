/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { PopulationDetailComponent } from 'app/entities/population/population-detail.component';
import { Population } from 'app/shared/model/population.model';

describe('Component Tests', () => {
    describe('Population Management Detail Component', () => {
        let comp: PopulationDetailComponent;
        let fixture: ComponentFixture<PopulationDetailComponent>;
        const route = ({ data: of({ population: new Population(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [PopulationDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(PopulationDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PopulationDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.population).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
