import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPartenaireCtm } from 'app/shared/model/partenaire-ctm.model';

@Component({
    selector: 'jhi-partenaire-ctm-detail',
    templateUrl: './partenaire-ctm-detail.component.html'
})
export class PartenaireCtmDetailComponent implements OnInit {
    partenaireCtm: IPartenaireCtm;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ partenaireCtm }) => {
            this.partenaireCtm = partenaireCtm;
        });
    }

    previousState() {
        window.history.back();
    }
}
