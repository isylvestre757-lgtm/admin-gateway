import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IClasse } from 'app/shared/model/classe.model';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';

type EntityResponseType = HttpResponse<IClasse>;
type EntityArrayResponseType = HttpResponse<IClasse[]>;

@Injectable({ providedIn: 'root' })
export class ClasseService {
    private header: HttpHeaders;
    //public resourceUrl = SERVER_API_URL + 'api/classes';
    public resourceUrl = SERVER_API_FINANCE_URL + 'api/classes';
    public resourceUrlTypePlanComptable = SERVER_API_FINANCE_URL + 'api/classes/plan-comptable';

    // constructor(protected http: HttpClient) {}
    constructor(private $localStorage: LocalStorageService, private $sessionStorage: SessionStorageService, protected http: HttpClient) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }
    getToken() {
        return this.$localStorage.retrieve('authenticationToken') || this.$sessionStorage.retrieve('authenticationToken');
    }

    create(classe: IClasse): Observable<EntityResponseType> {
        return this.http.post<IClasse>(this.resourceUrl, classe, { headers: this.header, observe: 'response' });
    }

    update(classe: IClasse): Observable<EntityResponseType> {
        return this.http.put<IClasse>(this.resourceUrl, classe, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IClasse>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IClasse[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    queryByTypePlanComptable(typePlanComptableId: number): Observable<EntityArrayResponseType> {
        return this.http.get<IClasse[]>(`${this.resourceUrlTypePlanComptable}/${typePlanComptableId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
