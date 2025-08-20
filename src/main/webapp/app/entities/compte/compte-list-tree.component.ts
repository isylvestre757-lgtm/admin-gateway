import { Component, Injectable } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, BehaviorSubject } from 'rxjs';
import { JhiEventManager, JhiAlertService } from 'ng-jhipster';
import { AccountService } from 'app/core';
import { CompteService } from './compte.service';
import { ITypePlanComptable } from 'app/shared/model/type-plan-comptable.model';
import { ICompteTreeTable, CompteTreeTable } from 'app/shared/model/compte-treetable.model';

export class TreeItemsNode {
    compteId: number;
    classeCompte: string;
    typeCompte: string;
    numero: string;
    libelle: string;
    feuille: boolean;
    compteAffilie: string;
    compteAffilieId: number;
}

export class TreeItemNode {
    children: TreeItemNode[];
    data: TreeItemsNode;
}

export class TreeObjNode {
    data: TreeItemNode[];
}

@Injectable()
export class ChecklistDatabase {
    comptesTreeTable: ICompteTreeTable[];
    currentAccount: any;
    eventSubscriber: Subscription;
    dataChange = new BehaviorSubject<TreeItemNode[]>([]);
    treeData: any[];

    get data(): TreeItemNode[] {
        return this.dataChange.value;
    }

    typePlanComptable: ITypePlanComptable;

    childrens: TreeItemNode[];
    constructor(
        protected compteService: CompteService,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager
    ) {
        this.activatedRoute.data.subscribe(({ typePlanComptable }) => {
            this.typePlanComptable = typePlanComptable;
            this.initialize();
        });
    }

    initialize() {
        this.childrens = [];
        this.comptesTreeTable = new Array<CompteTreeTable>();
        this.compteService
            .queryTreeData({ typePlanComptableId: this.typePlanComptable.id })
            .subscribe(
                (res: HttpResponse<CompteTreeTable[]>) => this.paginateComptesTreeTable(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    protected paginateComptesTreeTable(dataCompteTreeTables: ICompteTreeTable[], headers: HttpHeaders) {
        this.comptesTreeTable = dataCompteTreeTables;
        this.treeData = this.comptesTreeTable;
        const data = this.BuildTree(this.comptesTreeTable);

        // Notify the change.
        this.dataChange.next(data);
    }

    BuildTree(listObj: ICompteTreeTable[]): TreeItemNode[] {
        return listObj //.filter(cpt => (cpt.compteAffilieId===null))
            .map(o => {
                const nodes = new TreeItemsNode();
                nodes.compteId = o.compteId;
                nodes.classeCompte = o.classeCompte;
                nodes.typeCompte = o.typeCompte;
                nodes.numero = o.numero;
                nodes.libelle = o.libelle;
                nodes.feuille = o.feuille;
                nodes.compteAffilie = o.compteAffilie;
                const node = new TreeItemNode();
                node.data = nodes;
                const children = listObj.filter(cpt => cpt.compteAffilieId === o.compteId);
                console.log('PRINCI :' + nodes.numero, children);
                if (children && children.length > 0) {
                    node.children = this.BuildTree(children);
                }

                return node;
            });
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}

@Component({
    selector: 'jhi-compte-list-tree',
    templateUrl: './compte-list-tree.component.html',
    styleUrls: ['./compte-list-tree.scss'],
    providers: [ChecklistDatabase]
})
export class CompteListTreeComponent {
    selectedRows: any[];
    nodesP: TreeObjNode;

    constructor(private database: ChecklistDatabase) {
        database.dataChange.subscribe(data => {
            this.nodesP = new TreeObjNode();
            this.nodesP.data = data;
        });
    }
    nodeSelect(event) {
        console.log(event);
    }
}
