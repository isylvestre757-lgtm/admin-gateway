import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';

@Component({
    selector: 'jhi-structure-type-structure-detail',
    templateUrl: './structure-type-structure-detail.component.html'
})
export class StructureTypeStructureDetailComponent implements OnInit {
    structureTypeStructure: IStructureTypeStructure;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ structureTypeStructure }) => {
            this.structureTypeStructure = structureTypeStructure;
        });
    }

    previousState() {
        window.history.back();
    }
}
