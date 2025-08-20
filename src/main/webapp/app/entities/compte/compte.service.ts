import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ICompte } from 'app/shared/model/compte.model';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';
import { ICategorieCompte } from 'app/shared/model/categorie-compte.model';
import { ICompteTreeTable } from 'app/shared/model/compte-treetable.model';

type EntityResponseType = HttpResponse<ICompte>;
type EntityArrayResponseType = HttpResponse<ICompte[]>;

type EntityArrayResponseTypeCompteTreeTable = HttpResponse<ICompteTreeTable[]>;

@Injectable({ providedIn: 'root' })
export class CompteService {
    private header: HttpHeaders;
    //public resourceUrl = SERVER_API_URL + 'api/comptes';
    public resourceUrl = SERVER_API_FINANCE_URL + 'api/comptes';
    public resourceUrlClasse = SERVER_API_FINANCE_URL + 'api/comptes/classe';
    public resourceCategorieCompteUrl = SERVER_API_FINANCE_URL + 'api/categorie-comptes';
    //constructor(protected http: HttpClient) {}
    constructor(private $localStorage: LocalStorageService, private $sessionStorage: SessionStorageService, protected http: HttpClient) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }
    getToken() {
        return this.$localStorage.retrieve('authenticationToken') || this.$sessionStorage.retrieve('authenticationToken');
    }

    create(compte: ICompte): Observable<EntityResponseType> {
        return this.http.post<ICompte>(this.resourceUrl, compte, { headers: this.header, observe: 'response' });
    }

    update(compte: ICompte): Observable<EntityResponseType> {
        return this.http.put<ICompte>(this.resourceUrl, compte, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ICompte>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ICompte[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    queryCompteIfFeuille(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ICompte[]>(this.resourceUrl + '/feuille', { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    findCompteAffilieTypeCompte(niveau: number, idTypePlanComptable: number): Observable<EntityArrayResponseType> {
        return this.http.get<ICompte[]>(
            `${this.resourceUrl + '/compte-affilie'}?niveau=${niveau}&idTypePlanComptable=${idTypePlanComptable}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    queryComptesClasse(classe: string, typecompte: string): Observable<EntityArrayResponseType> {
        return this.http.get<ICompte[]>(`${this.resourceUrlClasse}?classe=${classe}&typecompte=${typecompte}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    findCompteByTypePlanComptable(typePlanComptableId: number): Observable<EntityArrayResponseType> {
        return this.http.get<ICompte[]>(`${this.resourceUrl + '/typeplancomptable'}/${typePlanComptableId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    findCompteIfFeuilleByTPC(idTypePlanComptable: number): Observable<EntityArrayResponseType> {
        return this.http.get<ICompte[]>(`${this.resourceUrl + '/feuilleTPC'}/${idTypePlanComptable}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    findCategorieCompte(code: string): Observable<EntityResponseType> {
        return this.http.get<ICategorieCompte>(`${this.resourceCategorieCompteUrl + '/code'}?code=${code}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryTreeData(req?: any): Observable<EntityArrayResponseTypeCompteTreeTable> {
        const options = createRequestOption(req);
        return this.http.get<ICompteTreeTable[]>(`${this.resourceUrl}/treetable`, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }
}
