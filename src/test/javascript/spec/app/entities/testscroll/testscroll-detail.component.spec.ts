/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TestscrollDetailComponent } from 'app/entities/testscroll/testscroll-detail.component';
import { Testscroll } from 'app/shared/model/testscroll.model';

describe('Component Tests', () => {
    describe('Testscroll Management Detail Component', () => {
        let comp: TestscrollDetailComponent;
        let fixture: ComponentFixture<TestscrollDetailComponent>;
        const route = ({ data: of({ testscroll: new Testscroll(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TestscrollDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(TestscrollDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TestscrollDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.testscroll).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
