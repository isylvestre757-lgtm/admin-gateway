import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IBilletage } from 'app/shared/model/billetage.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IBilletage>;
type EntityArrayResponseType = HttpResponse<IBilletage[]>;

@Injectable({ providedIn: 'root' })
export class BilletageService {
    public resourceUrl = SERVER_API_FINANCE_URL + 'api/billetages';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(billetage: IBilletage): Observable<EntityResponseType> {
        return this.http.post<IBilletage>(this.resourceUrl, billetage, { headers: this.header, observe: 'response' });
    }

    update(billetage: IBilletage): Observable<EntityResponseType> {
        return this.http.put<IBilletage>(this.resourceUrl, billetage, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IBilletage>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IBilletage[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
