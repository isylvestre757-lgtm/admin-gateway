/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { PartenaireCtmDetailComponent } from 'app/entities/partenaire-ctm/partenaire-ctm-detail.component';
import { PartenaireCtm } from 'app/shared/model/partenaire-ctm.model';

describe('Component Tests', () => {
    describe('PartenaireCtm Management Detail Component', () => {
        let comp: PartenaireCtmDetailComponent;
        let fixture: ComponentFixture<PartenaireCtmDetailComponent>;
        const route = ({ data: of({ partenaireCtm: new PartenaireCtm(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [PartenaireCtmDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(PartenaireCtmDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PartenaireCtmDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.partenaireCtm).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
