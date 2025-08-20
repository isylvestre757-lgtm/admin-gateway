/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { StructureTypeStructureDetailComponent } from 'app/entities/structure-type-structure/structure-type-structure-detail.component';
import { StructureTypeStructure } from 'app/shared/model/structure-type-structure.model';

describe('Component Tests', () => {
    describe('StructureTypeStructure Management Detail Component', () => {
        let comp: StructureTypeStructureDetailComponent;
        let fixture: ComponentFixture<StructureTypeStructureDetailComponent>;
        const route = ({ data: of({ structureTypeStructure: new StructureTypeStructure(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [StructureTypeStructureDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(StructureTypeStructureDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(StructureTypeStructureDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.structureTypeStructure).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
