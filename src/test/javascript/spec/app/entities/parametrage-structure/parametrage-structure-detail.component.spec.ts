/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ParametrageStructureDetailComponent } from 'app/entities/parametrage-structure/parametrage-structure-detail.component';
import { ParametrageStructure } from 'app/shared/model/parametrage-structure.model';

describe('Component Tests', () => {
    describe('ParametrageStructure Management Detail Component', () => {
        let comp: ParametrageStructureDetailComponent;
        let fixture: ComponentFixture<ParametrageStructureDetailComponent>;
        const route = ({ data: of({ parametrageStructure: new ParametrageStructure(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ParametrageStructureDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(ParametrageStructureDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ParametrageStructureDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.parametrageStructure).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
