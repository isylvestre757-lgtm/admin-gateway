/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ParametrageDetailComponent } from 'app/entities/parametrage/parametrage-detail.component';
import { Parametrage } from 'app/shared/model/parametrage.model';

describe('Component Tests', () => {
    describe('Parametrage Management Detail Component', () => {
        let comp: ParametrageDetailComponent;
        let fixture: ComponentFixture<ParametrageDetailComponent>;
        const route = ({ data: of({ parametrage: new Parametrage(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ParametrageDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(ParametrageDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ParametrageDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.parametrage).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
