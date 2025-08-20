/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ServiceOffertDetailComponent } from 'app/entities/service-offert/service-offert-detail.component';
import { ServiceOffert } from 'app/shared/model/service-offert.model';

describe('Component Tests', () => {
    describe('ServiceOffert Management Detail Component', () => {
        let comp: ServiceOffertDetailComponent;
        let fixture: ComponentFixture<ServiceOffertDetailComponent>;
        const route = ({ data: of({ serviceOffert: new ServiceOffert(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ServiceOffertDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(ServiceOffertDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ServiceOffertDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.serviceOffert).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
