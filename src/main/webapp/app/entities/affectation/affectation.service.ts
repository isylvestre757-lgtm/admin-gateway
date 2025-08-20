import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IAffectation } from 'app/shared/model/affectation.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IAffectation>;
type EntityArrayResponseType = HttpResponse<IAffectation[]>;

@Injectable({ providedIn: 'root' })
export class AffectationService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/affectations';
    private header: HttpHeaders;
    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(affectation: IAffectation): Observable<EntityResponseType> {
        return this.http.post<IAffectation>(this.resourceUrl, affectation, { headers: this.header, observe: 'response' });
    }

    update(affectation: IAffectation): Observable<EntityResponseType> {
        return this.http.put<IAffectation>(this.resourceUrl, affectation, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IAffectation>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IAffectation[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
