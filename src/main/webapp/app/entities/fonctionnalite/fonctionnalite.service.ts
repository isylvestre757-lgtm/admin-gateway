import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IFonctionnalite } from 'app/shared/model/fonctionnalite.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IFonctionnalite>;
type EntityArrayResponseType = HttpResponse<IFonctionnalite[]>;

@Injectable({ providedIn: 'root' })
export class FonctionnaliteService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/fonctionnalites';

    private header :HttpHeaders;
    constructor(protected http: HttpClient,private authServerProvider: AuthServerProvider) {
        this.header= new HttpHeaders()
             .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
             .set('Accept', 'application/json')
             .set('Content-Type', 'application/json');
     }

    create(fonctionnalite: IFonctionnalite): Observable<EntityResponseType> {
        return this.http.post<IFonctionnalite>(this.resourceUrl, fonctionnalite, { headers: this.header , observe: 'response' });
    }

    update(fonctionnalite: IFonctionnalite): Observable<EntityResponseType> {
        return this.http.put<IFonctionnalite>(this.resourceUrl, fonctionnalite, { headers: this.header , observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IFonctionnalite>(`${this.resourceUrl}/${id}`, { headers: this.header , observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IFonctionnalite[]>(this.resourceUrl, { params: options, headers: this.header , observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header , observe: 'response' });
    }
}
