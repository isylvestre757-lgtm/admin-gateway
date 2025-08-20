import './vendor.ts';

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { Ng2Webstorage } from 'ngx-webstorage';
import { NgJhipsterModule } from 'ng-jhipster';

import { AuthInterceptor } from './blocks/interceptor/auth.interceptor';
import { AuthExpiredInterceptor } from './blocks/interceptor/auth-expired.interceptor';
import { ErrorHandlerInterceptor } from './blocks/interceptor/errorhandler.interceptor';
import { NotificationInterceptor } from './blocks/interceptor/notification.interceptor';
import { AdmingatewaySharedModule } from 'app/shared';
import { AdmingatewayCoreModule } from 'app/core';
import { AdmingatewayAppRoutingModule } from './app-routing.module';
import { AdmingatewayHomeModule } from './home/home.module';
import { AdmingatewayConnexionModule } from './connexion/connexion.module';
import { AdmingatewayDashbordModule } from './dashbord/dashbord.module';
import { AdmingatewayAccountModule } from './account/account.module';
import { AdmingatewayEntityModule } from './entities/entity.module';
import * as moment from 'moment';
// jhipster-needle-angular-add-module-import JHipster will add new module here
import { JhiMainComponent, NavbarComponent, FooterComponent, ErrorComponent } from './layouts';
import { LeftSideMenuComponent } from './layouts/left-side-menu/left-side-menu.component';

// dashbord package
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { PERFECT_SCROLLBAR_CONFIG } from 'ngx-perfect-scrollbar';
import { PerfectScrollbarConfigInterface } from 'ngx-perfect-scrollbar';
import { BsDropdownModule } from 'ngx-bootstrap';

import { InfiniteScrollModule } from 'ngx-infinite-scroll';

const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
    suppressScrollX: true
};

@NgModule({
    imports: [
        BrowserModule,
        AdmingatewayAppRoutingModule,
        Ng2Webstorage.forRoot({ prefix: 'jhi', separator: '-' }),
        NgJhipsterModule.forRoot({
            // set below to true to make alerts look like toast
            alertAsToast: false,
            alertTimeout: 5000
        }),
        AdmingatewaySharedModule.forRoot(),
        AdmingatewayConnexionModule,
        AdmingatewayCoreModule,
        AdmingatewayHomeModule,
        AdmingatewayAccountModule,
        // jhipster-needle-angular-add-module JHipster will add new module here
        AdmingatewayEntityModule,
        AdmingatewayDashbordModule,
        BsDropdownModule.forRoot(),
        PerfectScrollbarModule,
        BrowserAnimationsModule,
        InfiniteScrollModule
    ],
    declarations: [JhiMainComponent, NavbarComponent, ErrorComponent, FooterComponent, LeftSideMenuComponent],
    providers: [
        {
            provide: HTTP_INTERCEPTORS,
            useClass: AuthInterceptor,
            multi: true
        },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: AuthExpiredInterceptor,
            multi: true
        },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: ErrorHandlerInterceptor,
            multi: true
        },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: NotificationInterceptor,
            multi: true
        },
        {
            provide: PERFECT_SCROLLBAR_CONFIG,
            useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG
        }
    ],
    bootstrap: [JhiMainComponent]
})
export class AdmingatewayAppModule {
    constructor(private dpConfig: NgbDatepickerConfig) {
        this.dpConfig.minDate = { year: moment().year() - 100, month: 1, day: 1 };
    }
}
