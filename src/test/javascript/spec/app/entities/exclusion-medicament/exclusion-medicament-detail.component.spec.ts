/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ExclusionMedicamentDetailComponent } from 'app/entities/exclusion-medicament/exclusion-medicament-detail.component';
import { ExclusionMedicament } from 'app/shared/model/exclusion-medicament.model';

describe('Component Tests', () => {
    describe('ExclusionMedicament Management Detail Component', () => {
        let comp: ExclusionMedicamentDetailComponent;
        let fixture: ComponentFixture<ExclusionMedicamentDetailComponent>;
        const route = ({ data: of({ exclusionMedicament: new ExclusionMedicament(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ExclusionMedicamentDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(ExclusionMedicamentDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ExclusionMedicamentDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.exclusionMedicament).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
