import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { INatureOperation } from 'app/shared/model/nature-operation.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<INatureOperation>;
type EntityArrayResponseType = HttpResponse<INatureOperation[]>;

@Injectable({ providedIn: 'root' })
export class NatureOperationService {
    public resourceUrl = SERVER_API_FINANCE_URL + 'api/nature-operations';
    public resourceUrlAdmin = SERVER_API_FINANCE_URL + 'api/nature-operations/admin';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(natureOperation: INatureOperation): Observable<EntityResponseType> {
        return this.http.post<INatureOperation>(this.resourceUrl, natureOperation, { headers: this.header, observe: 'response' });
    }

    update(natureOperation: INatureOperation): Observable<EntityResponseType> {
        return this.http.put<INatureOperation>(this.resourceUrl, natureOperation, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<INatureOperation>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<INatureOperation[]>(this.resourceUrlAdmin, { headers: this.header, params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    findNOByTypePlanComptable(idTypePlanComptable: number): Observable<EntityArrayResponseType> {
        return this.http.get<INatureOperation[]>(`${this.resourceUrl + '/TPC'}/${idTypePlanComptable}`, {
            headers: this.header,
            observe: 'response'
        });
    }
}
