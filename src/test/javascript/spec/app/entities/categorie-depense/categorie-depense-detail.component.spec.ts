/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { CategorieDepenseDetailComponent } from 'app/entities/categorie-depense/categorie-depense-detail.component';
import { CategorieDepense } from 'app/shared/model/categorie-depense.model';

describe('Component Tests', () => {
    describe('CategorieDepense Management Detail Component', () => {
        let comp: CategorieDepenseDetailComponent;
        let fixture: ComponentFixture<CategorieDepenseDetailComponent>;
        const route = ({ data: of({ categorieDepense: new CategorieDepense(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [CategorieDepenseDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(CategorieDepenseDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(CategorieDepenseDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.categorieDepense).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
