/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ServiceoffertPrestationDetailComponent } from 'app/entities/serviceoffert-prestation/serviceoffert-prestation-detail.component';
import { ServiceoffertPrestation } from 'app/shared/model/serviceoffert-prestation.model';

describe('Component Tests', () => {
    describe('ServiceoffertPrestation Management Detail Component', () => {
        let comp: ServiceoffertPrestationDetailComponent;
        let fixture: ComponentFixture<ServiceoffertPrestationDetailComponent>;
        const route = ({ data: of({ serviceoffertPrestation: new ServiceoffertPrestation(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ServiceoffertPrestationDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(ServiceoffertPrestationDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ServiceoffertPrestationDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.serviceoffertPrestation).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
