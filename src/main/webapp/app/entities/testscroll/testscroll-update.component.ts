import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITestscroll } from 'app/shared/model/testscroll.model';
import { TestscrollService } from './testscroll.service';

@Component({
    selector: 'jhi-testscroll-update',
    templateUrl: './testscroll-update.component.html'
})
export class TestscrollUpdateComponent implements OnInit {
    testscroll: ITestscroll;
    isSaving: boolean;

    constructor(protected testscrollService: TestscrollService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ testscroll }) => {
            this.testscroll = testscroll;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.testscroll.id !== undefined) {
            this.subscribeToSaveResponse(this.testscrollService.update(this.testscroll));
        } else {
            this.subscribeToSaveResponse(this.testscrollService.create(this.testscroll));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITestscroll>>) {
        result.subscribe((res: HttpResponse<ITestscroll>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
