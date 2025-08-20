import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeService } from 'app/shared/model/type-service.model';

@Component({
    selector: 'jhi-type-service-detail',
    templateUrl: './type-service-detail.component.html'
})
export class TypeServiceDetailComponent implements OnInit {
    typeService: ITypeService;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeService }) => {
            this.typeService = typeService;
        });
    }

    previousState() {
        window.history.back();
    }
}
