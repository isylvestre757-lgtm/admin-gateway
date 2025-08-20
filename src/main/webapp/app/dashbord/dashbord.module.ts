import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import { DashbordComponent } from './dashbord.component';
import { DASHBORD_ROUTE } from './dashbord.route';
import { DashbordUtilisateursComponent } from './dashbord-utilisateurs.component';
import { DashbordPrestatairesComponent } from './dashbord-prestataires.component';
import { DashbordAssureursComponent } from './dashbord-assureurs.component';
import { DashbordRegimesComponent } from './dashbord-regimes.component';

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(DASHBORD_ROUTE)],
    declarations: [
        DashbordComponent,
        DashbordUtilisateursComponent,
        DashbordPrestatairesComponent,
        DashbordAssureursComponent,
        DashbordRegimesComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayDashbordModule {}
