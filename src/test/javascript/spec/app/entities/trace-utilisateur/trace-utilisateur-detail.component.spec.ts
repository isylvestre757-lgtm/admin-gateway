/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AdmingatewayTestModule } from '../../../test.module';
import { TraceUtilisateurDetailComponent } from 'app/entities/trace-utilisateur/trace-utilisateur-detail.component';
import { TraceUtilisateur } from 'app/shared/model/trace-utilisateur.model';

describe('Component Tests', () => {
    describe('TraceUtilisateur Management Detail Component', () => {
        let comp: TraceUtilisateurDetailComponent;
        let fixture: ComponentFixture<TraceUtilisateurDetailComponent>;
        const route = ({ data: of({ traceUtilisateur: new TraceUtilisateur(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [AdmingatewayTestModule],
                declarations: [TraceUtilisateurDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(TraceUtilisateurDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TraceUtilisateurDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.traceUtilisateur).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
