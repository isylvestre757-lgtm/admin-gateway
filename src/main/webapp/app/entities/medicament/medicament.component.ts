import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, Observable } from 'rxjs';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IMedicament } from 'app/shared/model/medicament.model';
import { AccountService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { MedicamentService } from './medicament.service';
import { INomenclature } from 'app/shared/model/nomenclature.model';

import * as XLSX from 'ts-xlsx';
@Component({
    selector: 'jhi-medicament',
    templateUrl: './medicament.component.html'
})
export class MedicamentComponent implements OnInit, OnDestroy {
    currentAccount: any;
    medicaments: IMedicament[];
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

    arrayBuffer: any;
    file: File;

    isSaving: boolean;

    constructor(
        protected medicamentService: MedicamentService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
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
        this.medicamentService
            .query({
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IMedicament[]>) => this.paginateMedicaments(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        this.isSaving = false;
    }

    loadPage(page: number) {
        if (page !== this.previousPage) {
            this.previousPage = page;
            this.transition();
        }
    }

    transition() {
        this.router.navigate(['/medicament'], {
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
            '/medicament',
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
        this.registerChangeInMedicaments();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IMedicament) {
        return item.id;
    }

    registerChangeInMedicaments() {
        this.eventSubscriber = this.eventManager.subscribe('medicamentListModification', response => {
            this.onError(response.content);
            this.loadAll();
        });

        // this.eventSubscriber = this.eventManager.subscribe('reload', response => this.loadAll());
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected paginateMedicaments(data: IMedicament[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.queryCount = this.totalItems;
        this.medicaments = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    saveMany() {
        this.isSaving = true;
        if (typeof this.file !== 'undefined') {
            const fileReader = new FileReader();
            fileReader.onload = e => {
                this.arrayBuffer = fileReader.result;
                const data = new Uint8Array(this.arrayBuffer);
                const arr = new Array();
                for (let i = 0; i !== data.length; ++i) {
                    arr[i] = String.fromCharCode(data[i]);
                }
                // for(var i = 1; i != arr.length; ++i)console.log(arr[i]);
                const bstr = arr.join('');
                const workbook = XLSX.read(bstr, { type: 'binary' });
                const first_sheet_name = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[first_sheet_name];
                const h: any[] = this.get_header_row(worksheet);
                if (
                    h.length === 9 &&
                    h[0] === 'nomCommercial' &&
                    h[1] === 'dci' &&
                    h[2] === 'dosage' &&
                    h[3] === 'formePharmaceutique' &&
                    h[4] === 'presentation' &&
                    h[5] === 'prixPublic' &&
                    h[6] === 'laboratoire' &&
                    h[7] === 'numAutorisation' &&
                    h[8] === 'dateAutorisation'
                ) {
                    /* const datas: Array<any> = XLSX.utils.sheet_to_json(worksheet, { raw: true });
                    for (const d of datas) {
                        const nom: INomenclature = {
                            id: d.nomenclature,
                            libelle: null,
                            code: null
                        };
                        const med: IMedicament = {
                            id: null,
                            libelle: d.libelle,
                            code: d.code,
                            nomenclature: nom
                        };
                        this.subscribeToSaveResponse(this.medicamentService.create(med));
                    } */
                    const datas: Array<IMedicament> = XLSX.utils.sheet_to_json(worksheet, { raw: true });
                    for (const med of datas) {
                        // console.log(med.code_nomenclature+" "+med.libelle_nomenclature);
                        this.subscribeToSaveResponse(this.medicamentService.create(med));
                    }
                    this.loadAll();
                    this.jhiAlertService.success('Enregistrement effectué avec succès.', null, null);
                } else if (
                    h.length !== 9 ||
                    h[0] !== 'nomCommercial' ||
                    h[1] !== 'dci' ||
                    h[2] !== 'dosage' ||
                    h[3] !== 'formePharmaceutique' ||
                    h[4] !== 'presentation' ||
                    h[5] !== 'prixPublic' ||
                    h[6] !== 'laboratoire' ||
                    h[7] !== 'numAutorisation' ||
                    h[8] !== 'dateAutorisation'
                ) {
                    this.jhiAlertService.error(
                        'Fichier invalide, il doit avoir neuf (09) colonnes (nomCommercial, dci, dosage, formePharmaceutique, presentation, prixPublic, laboratoire, numAutorisation, dateAutorisation)',
                        null,
                        null
                    );
                }
            };
            fileReader.readAsArrayBuffer(this.file);
        } else {
            this.jhiAlertService.error('Veuillez charger un fichier excel.', null, null);
        }
        this.isSaving = false;
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IMedicament>>) {
        result.subscribe((res: HttpResponse<IMedicament>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        // this.isSaving = false;
        // this.previousState();
        this.loadAll();
    }

    protected onSaveError() {
        // this.isSaving = false;
    }

    incomingfile(event) {
        this.file = event.target.files[0];
    }

    get_header_row(sheet) {
        const headers = [];
        const range = XLSX.utils.decode_range(sheet['!ref']);
        const R = range.s.r;
        let C = 0;
        for (C = range.s.c; C <= range.e.c; ++C) {
            const cell = sheet[XLSX.utils.encode_cell({ c: C, r: R })];
            let hdr = 'UNKNOWN ' + C;
            if (cell && cell.t) {
                hdr = (<any>XLSX.utils).format_cell(cell);
            }
            headers.push(hdr);
        }
        return headers;
    }
}
