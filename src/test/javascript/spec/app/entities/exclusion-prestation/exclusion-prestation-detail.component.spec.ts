/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ExclusionPrestationDetailComponent } from 'app/entities/exclusion-prestation/exclusion-prestation-detail.component';
import { ExclusionPrestation } from 'app/shared/model/exclusion-prestation.model';

describe('Component Tests', () => {
    describe('ExclusionPrestation Management Detail Component', () => {
        let comp: ExclusionPrestationDetailComponent;
        let fixture: ComponentFixture<ExclusionPrestationDetailComponent>;
        const route = ({ data: of({ exclusionPrestation: new ExclusionPrestation(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ExclusionPrestationDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(ExclusionPrestationDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ExclusionPrestationDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.exclusionPrestation).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
