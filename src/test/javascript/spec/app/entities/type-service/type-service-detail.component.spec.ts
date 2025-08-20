/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TypeServiceDetailComponent } from 'app/entities/type-service/type-service-detail.component';
import { TypeService } from 'app/shared/model/type-service.model';

describe('Component Tests', () => {
    describe('TypeService Management Detail Component', () => {
        let comp: TypeServiceDetailComponent;
        let fixture: ComponentFixture<TypeServiceDetailComponent>;
        const route = ({ data: of({ typeService: new TypeService(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TypeServiceDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(TypeServiceDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TypeServiceDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.typeService).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
