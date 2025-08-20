/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { AppliDetailComponent } from 'app/entities/appli/appli-detail.component';
import { Appli } from 'app/shared/model/appli.model';

describe('Component Tests', () => {
    describe('Appli Management Detail Component', () => {
        let comp: AppliDetailComponent;
        let fixture: ComponentFixture<AppliDetailComponent>;
        const route = ({ data: of({ appli: new Appli(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [AppliDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(AppliDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(AppliDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.appli).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
