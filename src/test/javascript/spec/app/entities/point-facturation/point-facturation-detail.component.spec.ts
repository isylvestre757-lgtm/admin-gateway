/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { PointFacturationDetailComponent } from 'app/entities/point-facturation/point-facturation-detail.component';
import { PointFacturation } from 'app/shared/model/point-facturation.model';

describe('Component Tests', () => {
    describe('PointFacturation Management Detail Component', () => {
        let comp: PointFacturationDetailComponent;
        let fixture: ComponentFixture<PointFacturationDetailComponent>;
        const route = ({ data: of({ pointFacturation: new PointFacturation(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [PointFacturationDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(PointFacturationDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PointFacturationDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.pointFacturation).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
