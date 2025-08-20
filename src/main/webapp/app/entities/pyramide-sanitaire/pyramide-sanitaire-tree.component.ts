import { Component, Injectable, ViewChild, ElementRef } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { PyramideSanitaireService } from '.';
import { JhiAlertService, JhiEventManager } from 'ng-jhipster';
import { AccountService } from 'app/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IPyramideSanitaireTreeTable, PyramideSanitaireTreeTable } from 'app/shared/model/pyramide-sanitaire-treetable.model';

/**
 * Node for to-do item  1
 */
export class TreeItemsNode {
    id: string;
    item: string;
    code: string;
    tutelle: string;
}

/**
 * Node for to-do item 2
 */
export class TreeItemNode {
    children: TreeItemNode[];
    data: TreeItemsNode;
}

/**
 * Node for to-do item 3
 */
export class TreeObjNode {
    data: TreeItemNode[];
}

/** Flat to-do item node with expandable and level information */
export class TreeItemFlatNode {
    item: string;
    level: number;
    expandable: boolean;
    code: string;
}

/**
 * The Json object for to-do list data.
 */
const TREE_DATA3 = [
    { text: 'RMDK - Région médicale de DAKAR', code: '0.1', tutelle: "Ministère de la Santé et de l'Action Sociale" },
    { text: 'RMDL - Région médicale de DIOURBEL', code: '0.12', tutelle: "Ministère de la Santé et de l'Action Sociale" },
    { text: 'RMFK - Région médicale de FATICK', code: '0.13', tutelle: "Ministère de la Santé et de l'Action Sociale" },
    { text: 'RMKF - Région médicale de KAFFRINE', code: '0.22', tutelle: "Ministère de la Santé et de l'Action Sociale" },
    { text: 'DSDK07 - DS MBAO', code: '0.1.1', tutelle: 'Région médicale de DAKAR' },
    { text: 'DSDK08 - DS PIKINE', code: '0.1.1', tutelle: 'Région médicale de DAKAR' }
];

const TREE_DATA = [
    { text: 'Turkiye', code: '0.1' },
    { text: 'İstanbul', code: '0.1.1' },
    { text: 'Beykoz', code: '0.1.1.1' },
    { text: 'Fatih', code: '0.1.1.1' },
    { text: 'Ankara', code: '0.1.2' },
    { text: 'Cankaya', code: '0.1.2.1' },
    { text: 'Etimesgut', code: '0.1.2.1' },
    { text: 'Elazig', code: '0.1.3' },
    { text: 'Palu', code: '0.1.3.1' },
    { text: 'Baskil', code: '0.1.3.2' },
    { text: 'Sivrice', code: '0.1.3.3' },
    { text: 'Italy', code: '0.200' },
    { text: 'BinetouX', code: '0.200.1' },
    { text: 'BinetouY', code: '0.200.1' }
];

const TREE_DATA2 = [
    { text: 'RMDK - Région médicale de DAKAR', code: '0.1.3200' },
    { text: 'RMFK - Région médicale de FATICK', code: '0.13.3200' },
    { text: 'DSDK01 - DS OUEST', code: '0.1.3200.101' }
];

/**
 * Checklist database, it can build a tree structured Json object.
 * Each node in Json object represents a to-do item or a category.
 * If a node is a category, it has children items and new items can be added under the category.
 */
@Injectable()
export class ChecklistDatabase {
    pyramideSanitaires: IPyramideSanitaireTreeTable[];
    currentAccount: any;
    eventSubscriber: Subscription;
    dataChange = new BehaviorSubject<TreeItemNode[]>([]);
    treeData: any[];
    get data(): TreeItemNode[] {
        return this.dataChange.value;
    }

    constructor(
        protected pyramideSanitaireService: PyramideSanitaireService,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager
    ) {
        this.initialize();
    }

    initialize() {
        //ICI BIG
        this.pyramideSanitaires = new Array<PyramideSanitaireTreeTable>();
        this.pyramideSanitaireService.queryTreeData().subscribe(
            //(res: HttpResponse<IPyramideSanitaireTreeTable[]>) => this.pyramideSanitaires = res.body,
            (res: HttpResponse<IPyramideSanitaireTreeTable[]>) => this.paginatePyramideSanitaires(res.body, res.headers),
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        //this.paginatePyramideSanitaires();
    }

    protected paginatePyramideSanitaires(dataPS: IPyramideSanitaireTreeTable[], headers: HttpHeaders) {
        //protected paginatePyramideSanitaires() {

        // this.treeData = TREE_DATA;
        // console.log('this.treeData ',this.treeData);
        // const data = this.buildFileTree(TREE_DATA, '0');
        this.pyramideSanitaires = dataPS;
        this.treeData = this.pyramideSanitaires;
        console.log('this.pyramideSanitaires ', this.pyramideSanitaires);
        const data = this.buildFileTree(this.pyramideSanitaires, '0');

        // Notify the change.
        this.dataChange.next(data);
    }

    /**
     * Build the file structure tree. The `value` is the Json object, or a sub-tree of a Json object.
     * The return value is the list of `TodoItemNode`.
     */

    buildFileTree(obj: any[], level: string): TreeItemNode[] {
        //console.log('maman ', obj, level);

        return obj
            .filter(
                o =>
                    //console.log('encora ',o.code.match(/\./g))
                    (<string>o.code).startsWith(level + '.') && (o.code.match(/\./g) || []).length === (level.match(/\./g) || []).length + 1
            )
            .map(o => {
                const nodes = new TreeItemsNode();
                nodes.id = o.id;
                nodes.item = o.text;
                nodes.code = o.code;
                nodes.tutelle = o.tutelle;

                const node = new TreeItemNode();
                node.data = nodes;

                const children = obj.filter(so => (<string>so.code).startsWith(level + '.'));
                if (children && children.length > 0) {
                    node.children = this.buildFileTree(children, o.code);
                }
                return node;
            });
    }

    /*  public filter(filterText: string) {
        //console.log('---filterText ', filterText);
        let filteredTreeData;
        if (filterText) {
            //console.log(this.treeData);
            filteredTreeData = this.treeData.filter(d => d.text.toLocaleLowerCase().indexOf(filterText.toLocaleLowerCase()) > -1);
            Object.assign([], filteredTreeData).forEach(ftd => {
                let str = <string>ftd.code;
                while (str.lastIndexOf('.') > -1) {
                    const index = str.lastIndexOf('.');
                    str = str.substring(0, index);
                    if (filteredTreeData.findIndex(t => t.code === str) === -1) {
                        const obj = this.treeData.find(d => d.code === str);
                        if (obj) {
                            filteredTreeData.push(obj);
                        }
                    }
                }
            });
        } else {
            filteredTreeData = this.treeData;
        }

        // Build the tree nodes from Json object. The result is a list of `TodoItemNode` with nested
        // file node as children.
        const data = this.buildFileTree(filteredTreeData, '0');
        // Notify the change.
        this.dataChange.next(data);
    }*/

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}

@Component({
    selector: 'jhi-pyramide-sanitaire-tree',
    templateUrl: './pyramide-sanitaire-tree.component.html',
    styleUrls: ['./pyramide-sanitaire-tree.scss'],
    providers: [ChecklistDatabase]
})
export class PyramideSanitaireTreeComponent {
    selectedRows: any[];
    nodesP: TreeObjNode;

    constructor(private database: ChecklistDatabase) {
        database.dataChange.subscribe(data => {
            this.nodesP = new TreeObjNode();
            this.nodesP.data = data;
            //console.log('-----/*-/* this.nodesP /*-/*----- ', this.nodesP);
        });
    }

    nodeSelect(event) {
        console.log(event);
    }
}
