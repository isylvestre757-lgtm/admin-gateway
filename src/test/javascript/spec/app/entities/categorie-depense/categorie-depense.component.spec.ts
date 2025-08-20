/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { HttpHeaders, HttpResponse } from '@angular/common/http';

import { AdmingatewayTestModule } from '../../../test.module';
import { CategorieDepenseComponent } from 'app/entities/categorie-depense/categorie-depense.component';
import { CategorieDepenseService } from 'app/entities/categorie-depense/categorie-depense.service';
import { CategorieDepense } from 'app/shared/model/categorie-depense.model';

describe('Component Tests', () => {
    describe('CategorieDepense Management Component', () => {
        let comp: CategorieDepenseComponent;
        let fixture: ComponentFixture<CategorieDepenseComponent>;
        let service: CategorieDepenseService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [CategorieDepenseComponent],
                providers: []
            })
                .overrideTemplate(CategorieDepenseComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(CategorieDepenseComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(CategorieDepenseService);
        });

        it('Should call load all on init', () => {
            // GIVEN
            const headers = new HttpHeaders().append('link', 'link;link');
            spyOn(service, 'query').and.returnValue(
                of(
                    new HttpResponse({
                        body: [new CategorieDepense(123)],
                        headers
                    })
                )
            );

            // WHEN
            comp.ngOnInit();

            // THEN
            expect(service.query).toHaveBeenCalled();
            expect(comp.categorieDepenses[0]).toEqual(jasmine.objectContaining({ id: 123 }));
        });
    });
});
