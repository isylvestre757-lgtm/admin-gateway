/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TypeLocaliteDetailComponent } from 'app/entities/type-localite/type-localite-detail.component';
import { TypeLocalite } from 'app/shared/model/type-localite.model';

describe('Component Tests', () => {
    describe('TypeLocalite Management Detail Component', () => {
        let comp: TypeLocaliteDetailComponent;
        let fixture: ComponentFixture<TypeLocaliteDetailComponent>;
        const route = ({ data: of({ typeLocalite: new TypeLocalite(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TypeLocaliteDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(TypeLocaliteDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TypeLocaliteDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.typeLocalite).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
