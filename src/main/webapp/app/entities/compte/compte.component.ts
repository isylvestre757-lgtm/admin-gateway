import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, from } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { ICompte, Compte } from 'app/shared/model/compte.model';
import { AccountService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { CompteService } from './compte.service';
import { ITypePlanComptable } from 'app/shared/model/type-plan-comptable.model';
import { TypePlanComptableService } from '../type-plan-comptable';
import { Treeview, ITreeview } from 'app/shared/model/treeview.model';

@Component({
    selector: 'jhi-compte',
    templateUrl: './compte.component.html',
    styleUrls: ['./compte.scss']
})
export class CompteComponent implements OnInit, OnDestroy {
    currentAccount: any;
    comptes: ICompte[];
    comptesPlans: ICompte[];
    comptesPlansSC: ICompte[];
    error: any;
    success: any;
    eventSubscriber: Subscription;
    routeData: any;
    links: any;
    totalItems: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;
    typeplancomptables: ITypePlanComptable[];
    iTreeviews: ITreeview[];
    //iTreeviewsComptes: ICompte[];

    public treeData: Object[] = [
        {
            nodeId: '1',
            nodeText: 'Documents',
            nodeChild: [{ nodeId: '11', nodeText: 'Team management.docx' }, { nodeId: '12', nodeText: 'Entity Framework Core.pdf' }]
        },
        {
            nodeId: '2',
            nodeText: 'Downloads',
            nodeChild: [
                { nodeId: '21', nodeText: 'Sales report.ppt' },
                { nodeId: '22', nodeText: 'Introduction to Angular.pdf' },
                { nodeId: '23', nodeText: 'Paint.exe' },
                { nodeId: '24', nodeText: 'TypeScript sample.zip' }
            ]
        },
        {
            nodeId: '3',
            nodeText: 'Music',
            nodeChild: [{ nodeId: '31', nodeText: 'Crazy tone.mp3' }]
        },
        {
            nodeId: '4',
            nodeText: 'Videos',
            nodeChild: [{ nodeId: '41', nodeText: 'Angular tutorials.mp4' }, { nodeId: '42', nodeText: 'Basics of Programming.mp4' }]
        }
    ];

    public treeFields: Object = {
        dataSource: this.treeData,
        id: 'nodeId',
        text: 'nodeText',
        child: 'nodeChild'
    };

    constructor(
        protected compteService: CompteService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected typePlanComptableService: TypePlanComptableService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager
    ) {
        this.itemsPerPage = ITEMS_PER_PAGE;
        this.routeData = this.activatedRoute.data.subscribe(data => {
            this.page = data.pagingParams.page;
            this.previousPage = data.pagingParams.page;
            this.reverse = data.pagingParams.ascending;
            this.predicate = data.pagingParams.predicate;
        });
    }

    loadAll() {
        this.compteService
            .query({
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<ICompte[]>) => this.paginateComptes(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        this.typePlanComptableService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypePlanComptable[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypePlanComptable[]>) => response.body)
            )
            .subscribe((res: ITypePlanComptable[]) => this.getTreeDataCompte(res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    loadPage(page: number) {
        if (page !== this.previousPage) {
            this.previousPage = page;
            this.transition();
        }
    }

    transition() {
        this.router.navigate(['/compte'], {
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
            '/compte',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    ngOnInit() {
        this.loadAll();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInComptes();
        this.treeFields;
        this.treeFieldsCompte;
    }

    // public getComptesByTypeCompte(idTypePlanComptable: number)
    // {
    //     console.log('TYPE PLAN COMPTABLE CHOISI  ******************************************* ::', idTypePlanComptable);
    //     this.compteService.findCompteByTypePlanComptable(idTypePlanComptable).subscribe(
    //         (res: HttpResponse<ICompte[]>) => {
    //             this.comptesPlans = [];
    //             this.comptesPlans = res.body;
    //             console.log('LISTE DES COMPTES  ******************************************* ::', this.comptesPlans);
    //         },
    //         (res: HttpErrorResponse) => this.onError(res.message)
    //     );
    //     return this.comptesPlans;
    // }

    getTreeDataCompte(data: ITypePlanComptable[]) {
        this.typeplancomptables = data;
        //console.log ("typeplancomptables ***************************",this.typeplancomptables);
        this.iTreeviews = new Array<Treeview>();

        if (this.typeplancomptables.length > 0) {
            for (const tp of this.typeplancomptables) {
                let tr = new Treeview();
                tr.nodeId = tp.id;
                tr.nodeText = tp.libelle;
                tr.nodeChild = [];
                //this.iTreeviewsComptes = new Array<Compte>();
                //this.getComptesByTypeCompte(tp.id);

                /* RECUPERATION DES COMPTES DE 1ER NIVEAU */
                console.log('TYPE PLAN COMPTABLE CHOISI  ******************************************* ::', tp.id);
                // this.compteService.findCompteByTypePlanComptable(tp.id).subscribe(
                //     (res: HttpResponse<ICompte[]>) => {
                //         this.comptesPlans = [];
                //         this.comptesPlans = res.body.filter(compte => compte.sousCompte === null);
                //         //console.log('RES.BODY  ******************************************* ::', res.body);

                //         if (this.comptesPlans.length > 0) {
                //             for (const n of this.comptesPlans) {
                //                 //let numlibcompte = n.numero + ' - ' + n.libelle
                //                 this.treeFieldsCompteNv1 = {
                //                     nodeId: n.id,
                //                     nodeText: n.libelle
                //                 };

                //                 // /* RECUPERATION DES SOUS COMPTES */
                //                 // // if (n.sousCompte !== undefined && n.sousCompte !== null)
                //                 // // {
                //                 // console.log('N.ID  ******************************************* ::', n.id);
                //                 // this.compteService.findCompteByTypePlanComptable(n.id).subscribe(
                //                 //     (res: HttpResponse<ICompte[]>) => {
                //                 //         console.log('LISTE DES COMPTES NIV 1  ******************************************* ::', n.id);
                //                 //         this.comptesPlansSC = [];
                //                 //         /* if (n.sousCompte !== undefined && n.sousCompte !== null)
                //                 //             { */
                //                 //         // this.comptesPlansSC = res.body.filter(compte => compte.sousCompte !== null?compte.sousCompte.id === n.id:null);
                //                 //         this.comptesPlansSC = res.body.filter(compte => compte.sousCompte.id === n.id);
                //                 //         console.log(
                //                 //             'LISTE DES SOUS COMPTES  ******************************************* ::',
                //                 //             this.comptesPlansSC
                //                 //         );

                //                 //         if (this.comptesPlansSC.length > 0) {
                //                 //             for (const sc of this.comptesPlansSC) {
                //                 //                 this.treeFieldsCompteSC = {
                //                 //                     nodeId: sc.id,
                //                 //                     nodeText: sc.libelle
                //                 //                 };
                //                 //                 tr.nodeChild.push(this.treeFieldsCompteSC);
                //                 //             }
                //                 //         }
                //                 //         //}
                //                 //     },
                //                 //     (res: HttpErrorResponse) => this.onError(res.message)
                //                 // );
                //                 // //}
                //                 tr.nodeChild.push(this.treeFieldsCompteNv1);
                //             }
                //         }
                //     },
                //     (res: HttpErrorResponse) => this.onError(res.message)
                // );
                //this.iTreeviewsComptes = this.comptesPlans;
                //console.log('LISTE DES COMPTES ctp ******************************************* ::', this.getComptesByTypeCompte(tp.id));
                this.iTreeviews.push(tr);
            }
            console.log('Itreeviews 2 --------------------------', this.iTreeviews);
        }
        this.treeFieldsCompte = {
            //dataSource: this.treeDataCompte,
            dataSource: this.iTreeviews,
            id: 'nodeId',
            text: 'nodeText',
            child: 'nodeChild'
        };
        console.log('treeFieldsCompte  --------------------------', this.treeFieldsCompte);
    }

    public treeDataCompte: ITreeview[] = this.iTreeviews;
    // [
    //     this.getTreeDataCompte()
    // ];

    public treeFieldsCompte: Object = {
        dataSource: this.treeDataCompte,
        //dataSource: this.iTreeviews,
        id: 'nodeId',
        text: 'nodeText',
        child: 'nodeChild'
    };

    public treeFieldsCompteNv1: Object = {
        nodeId: 'nodeId',
        text: 'nodeText'
    };

    public treeFieldsCompteSC: Object = {
        nodeId: 'nodeId',
        text: 'nodeText'
    };

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: ICompte) {
        return item.id;
    }

    registerChangeInComptes() {
        this.eventSubscriber = this.eventManager.subscribe('compteListModification', response => this.loadAll());
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected paginateComptes(data: ICompte[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.comptes = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}
