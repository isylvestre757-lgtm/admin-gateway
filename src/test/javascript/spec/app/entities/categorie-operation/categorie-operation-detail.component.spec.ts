/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { CategorieOperationDetailComponent } from 'app/entities/categorie-operation/categorie-operation-detail.component';
import { CategorieOperation } from 'app/shared/model/categorie-operation.model';

describe('Component Tests', () => {
    describe('CategorieOperation Management Detail Component', () => {
        let comp: CategorieOperationDetailComponent;
        let fixture: ComponentFixture<CategorieOperationDetailComponent>;
        const route = ({ data: of({ categorieOperation: new CategorieOperation(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [CategorieOperationDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(CategorieOperationDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(CategorieOperationDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.categorieOperation).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
