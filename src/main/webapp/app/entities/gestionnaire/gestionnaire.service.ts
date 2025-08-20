import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IGestionnaire } from 'app/shared/model/gestionnaire.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IGestionnaire>;
type EntityArrayResponseType = HttpResponse<IGestionnaire[]>;

@Injectable({ providedIn: 'root' })
export class GestionnaireService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/gestionnaires';

    private header :HttpHeaders;
    constructor(protected http: HttpClient,private authServerProvider: AuthServerProvider) {
        this.header= new HttpHeaders()
             .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
             .set('Accept', 'application/json')
             .set('Content-Type', 'application/json');
     }


    create(gestionnaire: IGestionnaire): Observable<EntityResponseType> {
        return this.http.post<IGestionnaire>(this.resourceUrl, gestionnaire, { headers: this.header , observe: 'response' });
    }

    update(gestionnaire: IGestionnaire): Observable<EntityResponseType> {
        return this.http.put<IGestionnaire>(this.resourceUrl, gestionnaire, { headers: this.header , observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IGestionnaire>(`${this.resourceUrl}/${id}`, { headers: this.header , observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IGestionnaire[]>(this.resourceUrl, { params: options, headers: this.header , observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header , observe: 'response' });
    }
}
