/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ServiceoffertMedicamentDetailComponent } from 'app/entities/serviceoffert-medicament/serviceoffert-medicament-detail.component';
import { ServiceoffertMedicament } from 'app/shared/model/serviceoffert-medicament.model';

describe('Component Tests', () => {
    describe('ServiceoffertMedicament Management Detail Component', () => {
        let comp: ServiceoffertMedicamentDetailComponent;
        let fixture: ComponentFixture<ServiceoffertMedicamentDetailComponent>;
        const route = ({ data: of({ serviceoffertMedicament: new ServiceoffertMedicament(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ServiceoffertMedicamentDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(ServiceoffertMedicamentDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ServiceoffertMedicamentDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.serviceoffertMedicament).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
