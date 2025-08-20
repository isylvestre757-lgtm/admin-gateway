/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { PyramideSanitaireDetailComponent } from 'app/entities/pyramide-sanitaire/pyramide-sanitaire-detail.component';
import { PyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';

describe('Component Tests', () => {
    describe('PyramideSanitaire Management Detail Component', () => {
        let comp: PyramideSanitaireDetailComponent;
        let fixture: ComponentFixture<PyramideSanitaireDetailComponent>;
        const route = ({ data: of({ pyramideSanitaire: new PyramideSanitaire(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [PyramideSanitaireDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(PyramideSanitaireDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PyramideSanitaireDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.pyramideSanitaire).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
