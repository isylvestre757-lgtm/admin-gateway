/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { ExclusionServiceDetailComponent } from 'app/entities/exclusion-service/exclusion-service-detail.component';
import { ExclusionService } from 'app/shared/model/exclusion-service.model';

describe('Component Tests', () => {
    describe('ExclusionService Management Detail Component', () => {
        let comp: ExclusionServiceDetailComponent;
        let fixture: ComponentFixture<ExclusionServiceDetailComponent>;
        const route = ({ data: of({ exclusionService: new ExclusionService(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [ExclusionServiceDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(ExclusionServiceDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ExclusionServiceDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.exclusionService).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
