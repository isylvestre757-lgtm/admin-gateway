import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IModePaiement } from 'app/shared/model/mode-paiement.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IModePaiement>;
type EntityArrayResponseType = HttpResponse<IModePaiement[]>;

@Injectable({ providedIn: 'root' })
export class ModePaiementService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/mode-paiements';
    private header :HttpHeaders;
    
    constructor(protected http: HttpClient,private authServerProvider: AuthServerProvider) {
        this.header= new HttpHeaders()
             .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
             .set('Accept', 'application/json')
             .set('Content-Type', 'application/json');
     }

    create(modePaiement: IModePaiement): Observable<EntityResponseType> {
        return this.http.post<IModePaiement>(this.resourceUrl, modePaiement, { headers: this.header , observe: 'response' });
    }

    update(modePaiement: IModePaiement): Observable<EntityResponseType> {
        return this.http.put<IModePaiement>(this.resourceUrl, modePaiement, { headers: this.header , observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IModePaiement>(`${this.resourceUrl}/${id}`, { headers: this.header , observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IModePaiement[]>(this.resourceUrl, { params: options, headers: this.header , observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header , observe: 'response' });
    }
}
