import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';

import { IPersonne } from 'app/shared/model/personne.model';
import { PersonneService } from './personne.service';

import { NgbDatepickerConfig, NgbDateParserFormatter, NgbCalendar } from '@ng-bootstrap/ng-bootstrap';
import { NgbDateFRParserFormatter } from '../../../app/shared/util/dateformat';

@Component({
    selector: 'jhi-personne-update',
    templateUrl: './personne-update.component.html',
    providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }]
})
export class PersonneUpdateComponent implements OnInit {
    personne: IPersonne;
    isSaving: boolean;
    dateNaissanceDp: any;

    v_annee_DEB: number;
    v_annee_FIN: number;

    constructor(
        protected personneService: PersonneService,
        protected activatedRoute: ActivatedRoute,
        config: NgbDatepickerConfig,
        calendar: NgbCalendar
    ) {
        //  this.v_annee_DEB = calendar.getToday().year - 65; //retraite
        this.v_annee_FIN = calendar.getToday().year; //majeur

        // customize default values of datepickers used by this component tree
        //  config.minDate = { year: this.v_annee_DEB, month: 1, day: 1 }; //1900
        config.maxDate = { year: this.v_annee_FIN, month: 12, day: 31 }; //2099

        // days that don't belong to current month are not visible
        config.outsideDays = 'hidden';

        // weekends are disabled
        //config.markDisabled = (date: NgbDate) => calendar.getWeekday(date) >= 6;
    }

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ personne }) => {
            this.personne = personne;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.personne.id !== undefined) {
            this.subscribeToSaveResponse(this.personneService.update(this.personne));
        } else {
            this.subscribeToSaveResponse(this.personneService.create(this.personne));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPersonne>>) {
        result.subscribe((res: HttpResponse<IPersonne>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
