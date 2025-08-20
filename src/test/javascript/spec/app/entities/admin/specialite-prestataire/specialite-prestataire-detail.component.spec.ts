/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../../test.module';
import { SpecialitePrestataireDetailComponent } from 'app/entities/admin/specialite-prestataire/specialite-prestataire-detail.component';
import { SpecialitePrestataire } from 'app/shared/model/admin/specialite-prestataire.model';

describe('Component Tests', () => {
    describe('SpecialitePrestataire Management Detail Component', () => {
        let comp: SpecialitePrestataireDetailComponent;
        let fixture: ComponentFixture<SpecialitePrestataireDetailComponent>;
        const route = ({ data: of({ specialitePrestataire: new SpecialitePrestataire(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [SpecialitePrestataireDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(SpecialitePrestataireDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(SpecialitePrestataireDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.specialitePrestataire).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
