import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ISchemaComptable } from 'app/shared/model/schema-comptable.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ISchemaComptable>;
type EntityArrayResponseType = HttpResponse<ISchemaComptable[]>;

@Injectable({ providedIn: 'root' })
export class SchemaComptableService {
    public resourceUrl = SERVER_API_FINANCE_URL + 'api/schema-comptables';
    public resourceUrlAdmin = SERVER_API_FINANCE_URL + 'api/schema-comptables/admin';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(schemaComptable: ISchemaComptable): Observable<EntityResponseType> {
        return this.http.post<ISchemaComptable>(this.resourceUrl, schemaComptable, { headers: this.header, observe: 'response' });
    }

    update(schemaComptable: ISchemaComptable): Observable<EntityResponseType> {
        return this.http.put<ISchemaComptable>(this.resourceUrl, schemaComptable, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ISchemaComptable>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ISchemaComptable[]>(this.resourceUrlAdmin, { headers: this.header, params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
