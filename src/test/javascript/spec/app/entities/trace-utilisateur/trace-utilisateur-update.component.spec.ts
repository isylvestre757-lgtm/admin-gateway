/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TraceUtilisateurUpdateComponent } from 'app/entities/trace-utilisateur/trace-utilisateur-update.component';
import { TraceUtilisateurService } from 'app/entities/trace-utilisateur/trace-utilisateur.service';
import { TraceUtilisateur } from 'app/shared/model/trace-utilisateur.model';

describe('Component Tests', () => {
    describe('TraceUtilisateur Management Update Component', () => {
        let comp: TraceUtilisateurUpdateComponent;
        let fixture: ComponentFixture<TraceUtilisateurUpdateComponent>;
        let service: TraceUtilisateurService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TraceUtilisateurUpdateComponent]
            })
                .overrideTemplate(TraceUtilisateurUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(TraceUtilisateurUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TraceUtilisateurService);
        });

        describe('save', () => {
            it(
                'Should call update service on save for existing entity',
                fakeAsync(() => {
                    // GIVEN
                    const entity = new TraceUtilisateur(123);
                    spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.traceUtilisateur = entity;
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
                    const entity = new TraceUtilisateur();
                    spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                    comp.traceUtilisateur = entity;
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
