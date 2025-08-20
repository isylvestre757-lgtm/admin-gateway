import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { INomenclature } from 'app/shared/model/nomenclature.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<INomenclature>;
type EntityArrayResponseType = HttpResponse<INomenclature[]>;

@Injectable({ providedIn: 'root' })
export class NomenclatureService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/nomenclatures';
    private header :HttpHeaders;
        
    constructor(protected http: HttpClient,private authServerProvider: AuthServerProvider) {
        this.header= new HttpHeaders()
             .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
             .set('Accept', 'application/json')
             .set('Content-Type', 'application/json');
     }

    create(nomenclature: INomenclature): Observable<EntityResponseType> {
        return this.http.post<INomenclature>(this.resourceUrl, nomenclature, { headers: this.header , observe: 'response' });
    }

    update(nomenclature: INomenclature): Observable<EntityResponseType> {
        return this.http.put<INomenclature>(this.resourceUrl, nomenclature, { headers: this.header , observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<INomenclature>(`${this.resourceUrl}/${id}`, { headers: this.header , observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<INomenclature[]>(this.resourceUrl, { params: options, headers: this.header , observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header , observe: 'response' });
    }
}
