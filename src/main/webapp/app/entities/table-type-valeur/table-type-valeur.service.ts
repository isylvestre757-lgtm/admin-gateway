import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITableTypeValeur } from 'app/shared/model/table-type-valeur.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ITableTypeValeur>;
type EntityArrayResponseType = HttpResponse<ITableTypeValeur[]>;

@Injectable({ providedIn: 'root' })
export class TableTypeValeurService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/table-type-valeurs';
    public resourceListTableTypeValeurUrl = SERVER_API_ADMIN_URL + 'api/table-type-valeurs/list';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(tableTypeValeur: ITableTypeValeur): Observable<EntityResponseType> {
        return this.http.post<ITableTypeValeur>(this.resourceUrl, tableTypeValeur, { headers: this.header, observe: 'response' });
    }

    update(tableTypeValeur: ITableTypeValeur): Observable<EntityResponseType> {
        return this.http.put<ITableTypeValeur>(this.resourceUrl, tableTypeValeur, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITableTypeValeur>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITableTypeValeur[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    getListTableTypeValeur(): Observable<EntityArrayResponseType> {
        return this.http.get<ITableTypeValeur[]>(this.resourceListTableTypeValeurUrl, { headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
