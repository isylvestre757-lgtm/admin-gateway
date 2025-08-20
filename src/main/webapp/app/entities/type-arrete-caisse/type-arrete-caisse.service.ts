import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITypeArreteCaisse } from 'app/shared/model/type-arrete-caisse.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ITypeArreteCaisse>;
type EntityArrayResponseType = HttpResponse<ITypeArreteCaisse[]>;

@Injectable({ providedIn: 'root' })
export class TypeArreteCaisseService {
    public resourceUrl = SERVER_API_FINANCE_URL + 'api/type-arrete-caisses';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(typeArreteCaisse: ITypeArreteCaisse): Observable<EntityResponseType> {
        return this.http.post<ITypeArreteCaisse>(this.resourceUrl, typeArreteCaisse, { headers: this.header, observe: 'response' });
    }

    update(typeArreteCaisse: ITypeArreteCaisse): Observable<EntityResponseType> {
        return this.http.put<ITypeArreteCaisse>(this.resourceUrl, typeArreteCaisse, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITypeArreteCaisse>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeArreteCaisse[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
