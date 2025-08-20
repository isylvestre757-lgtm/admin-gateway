/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TypePrestataireDetailComponent } from 'app/entities/type-prestataire/type-prestataire-detail.component';
import { TypePrestataire } from 'app/shared/model/type-prestataire.model';

describe('Component Tests', () => {
    describe('TypePrestataire Management Detail Component', () => {
        let comp: TypePrestataireDetailComponent;
        let fixture: ComponentFixture<TypePrestataireDetailComponent>;
        const route = ({ data: of({ typePrestataire: new TypePrestataire(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TypePrestataireDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(TypePrestataireDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TypePrestataireDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.typePrestataire).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
