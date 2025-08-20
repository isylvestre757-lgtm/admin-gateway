/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { RoleTypeStructureDetailComponent } from 'app/entities/role-type-structure/role-type-structure-detail.component';
import { RoleTypeStructure } from 'app/shared/model/role-type-structure.model';

describe('Component Tests', () => {
    describe('RoleTypeStructure Management Detail Component', () => {
        let comp: RoleTypeStructureDetailComponent;
        let fixture: ComponentFixture<RoleTypeStructureDetailComponent>;
        const route = ({ data: of({ roleTypeStructure: new RoleTypeStructure(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [RoleTypeStructureDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(RoleTypeStructureDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(RoleTypeStructureDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.roleTypeStructure).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
