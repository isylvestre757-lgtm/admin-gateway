/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { PartenaireCtmUpdateComponent } from 'app/entities/partenaire-ctm/partenaire-ctm-update.component';
import { PartenaireCtmService } from 'app/entities/partenaire-ctm/partenaire-ctm.service';
import { PartenaireCtm } from 'app/shared/model/partenaire-ctm.model';

describe('Component Tests', () => {
    describe('PartenaireCtm Management Update Component', () => {
        let comp: PartenaireCtmUpdateComponent;
        let fixture: ComponentFixture<PartenaireCtmUpdateComponent>;
        let service: PartenaireCtmService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [PartenaireCtmUpdateComponent]
            })
                .overrideTemplate(PartenaireCtmUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(PartenaireCtmUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PartenaireCtmService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new PartenaireCtm(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.partenaireCtm = entity;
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
                    const entity = new PartenaireCtm();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.partenaireCtm = entity;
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
