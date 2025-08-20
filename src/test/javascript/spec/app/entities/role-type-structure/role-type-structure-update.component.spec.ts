/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { RoleTypeStructureUpdateComponent } from 'app/entities/role-type-structure/role-type-structure-update.component';
import { RoleTypeStructureService } from 'app/entities/role-type-structure/role-type-structure.service';
import { RoleTypeStructure } from 'app/shared/model/role-type-structure.model';

describe('Component Tests', () => {
    describe('RoleTypeStructure Management Update Component', () => {
        let comp: RoleTypeStructureUpdateComponent;
        let fixture: ComponentFixture<RoleTypeStructureUpdateComponent>;
        let service: RoleTypeStructureService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [RoleTypeStructureUpdateComponent]
            })
                .overrideTemplate(RoleTypeStructureUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(RoleTypeStructureUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(RoleTypeStructureService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new RoleTypeStructure(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.roleTypeStructure = entity;
                    // WHEN
                    comp.save();
                    tick(); // simulate async

                    // THEN
                    expect(service.update).toHaveBeenCalledWith(entity);
                    expect(comp.isSaving).toEqual(false);
                })
            );

            it(
                'Should call create service on save for new entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new RoleTypeStructure();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.roleTypeStructure = entity;
                    // WHEN
                    comp.save();
                    tick(); // simulate async

                    // THEN
                    expect(service.create).toHaveBeenCalledWith(entity);
                    expect(comp.isSaving).toEqual(false);
                })
            );
        });
    });
});
