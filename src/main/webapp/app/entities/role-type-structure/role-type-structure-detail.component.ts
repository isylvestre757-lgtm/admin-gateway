import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IRoleTypeStructure } from 'app/shared/model/role-type-structure.model';

@Component({
    selector: 'jhi-role-type-structure-detail',
    templateUrl: './role-type-structure-detail.component.html'
})
export class RoleTypeStructureDetailComponent implements OnInit {
    roleTypeStructure: IRoleTypeStructure;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ roleTypeStructure }) => {
            this.roleTypeStructure = roleTypeStructure;
        });
    }

    previousState() {
        window.history.back();
    }
}
