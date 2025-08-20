import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DEBUG_INFO_ENABLED } from 'app/app.constants';
import { navbarRoute, errorRoute } from './layouts';
const LAYOUT_ROUTES = [navbarRoute, ...errorRoute];
@NgModule({
    imports: [
        RouterModule.forRoot(
            [
                {
                    path: 'admin',
                    loadChildren: './admin/admin.module#AdmingatewayAdminModule'
                },
                ...LAYOUT_ROUTES
            ],
            { useHash: true, enableTracing: DEBUG_INFO_ENABLED }
        )
    ],
    exports: [RouterModule]
})
export class AdmingatewayAppRoutingModule {}
// export class JhipsterLeftMenuAppRoutingModule {}
