/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TestscrollUpdateComponent } from 'app/entities/testscroll/testscroll-update.component';
import { TestscrollService } from 'app/entities/testscroll/testscroll.service';
import { Testscroll } from 'app/shared/model/testscroll.model';

describe('Component Tests', () => {
    describe('Testscroll Management Update Component', () => {
        let comp: TestscrollUpdateComponent;
        let fixture: ComponentFixture<TestscrollUpdateComponent>;
        let service: TestscrollService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TestscrollUpdateComponent]
            })
                .overrideTemplate(TestscrollUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(TestscrollUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TestscrollService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new Testscroll(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.testscroll = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new Testscroll();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.testscroll = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.create).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));
        });
    });
});
