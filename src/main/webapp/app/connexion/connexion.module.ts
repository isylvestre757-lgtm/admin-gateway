import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConnexionComponent } from './connexion.component';
import { RouterModule } from '@angular/router';
import { AdmingatewaySharedModule } from 'app/shared';
import { CONNEXION_ROUTE } from './connexion.route';
import { NgxSpinnerModule } from 'ngx-spinner';
@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild([CONNEXION_ROUTE]), NgxSpinnerModule],
    declarations: [ConnexionComponent]
})
export class AdmingatewayConnexionModule {}
