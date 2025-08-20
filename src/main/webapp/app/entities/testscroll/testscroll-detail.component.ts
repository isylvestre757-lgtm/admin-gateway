import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITestscroll } from 'app/shared/model/testscroll.model';

@Component({
    selector: 'jhi-testscroll-detail',
    templateUrl: './testscroll-detail.component.html'
})
export class TestscrollDetailComponent implements OnInit {
    testscroll: ITestscroll;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ testscroll }) => {
            this.testscroll = testscroll;
        });
    }

    previousState() {
        window.history.back();
    }
}
