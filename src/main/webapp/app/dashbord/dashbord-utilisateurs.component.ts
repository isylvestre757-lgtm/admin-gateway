import { OnInit, Component, Output, EventEmitter } from '@angular/core';
import { JhiAlertService } from 'ng-jhipster';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DashbordService } from './dashbord.service';
import { IUserTab } from 'app/shared/model/userTab.model';
import { Subscription } from 'rxjs';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
    selector: 'jhi-dashbord',
    templateUrl: './dashbord-utilisateurs.component.html',
    styleUrls: ['dashbord.scss']
})
export class DashbordUtilisateursComponent implements OnInit {
    @Output() clickevent = new EventEmitter<string>();
    motCles;

    currentAccount: any;
    userTabs: IUserTab[];
    error: any;
    success: any;
    eventSubscriber: Subscription;
    routeData: any;
    links: any;
    totalItems: any;
    queryCount: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;

    constructor(
        protected jhiAlertService: JhiAlertService,
        public activeModal: NgbActiveModal,
        protected dashbordService: DashbordService,
        protected router: Router
    ) {}

    ngOnInit() {
        this.motCles = '';
        this.loadAll();
    }

    loadAll() {
        this.dashbordService
            .queryUsersByMotcles(this.motCles, {
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IUserTab[]>) => this.paginateUserTab(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }
    loadPage(page: number) {
        if (page !== this.previousPage) {
            this.previousPage = page;
            this.transition();
        }
    }

    transition() {
        this.router.navigate(['/dashbord'], {
            queryParams: {
                page: this.page,
                size: this.itemsPerPage,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        });
        this.loadAll();
    }

    clear() {
        this.page = 0;
        this.router.navigate([
            '/dashbord',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    protected paginateUserTab(data: IUserTab[], headers: HttpHeaders) {
        this.totalItems = data.length;
        this.queryCount = this.totalItems;
        this.userTabs = data;
        // console.log(this.userTabs);
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    close() {
        this.clickevent.emit('closed');
        this.activeModal.dismiss('Succès');
    }
    recherche() {
        this.loadAll();
    }
}
