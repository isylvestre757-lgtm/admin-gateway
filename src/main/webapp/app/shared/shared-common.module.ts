import { NgModule } from '@angular/core';

import { AdmingatewaySharedLibsModule, JhiAlertComponent, JhiAlertErrorComponent } from './';

@NgModule({
    imports: [AdmingatewaySharedLibsModule],
    declarations: [JhiAlertComponent, JhiAlertErrorComponent],
    exports: [AdmingatewaySharedLibsModule, JhiAlertComponent, JhiAlertErrorComponent]
})
export class AdmingatewaySharedCommonModule {}
