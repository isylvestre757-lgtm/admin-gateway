/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { NomenclatureDetailComponent } from 'app/entities/nomenclature/nomenclature-detail.component';
import { Nomenclature } from 'app/shared/model/nomenclature.model';

describe('Component Tests', () => {
    describe('Nomenclature Management Detail Component', () => {
        let comp: NomenclatureDetailComponent;
        let fixture: ComponentFixture<NomenclatureDetailComponent>;
        const route = ({ data: of({ nomenclature: new Nomenclature(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [NomenclatureDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(NomenclatureDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(NomenclatureDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.nomenclature).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
