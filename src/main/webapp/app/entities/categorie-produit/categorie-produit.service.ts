import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_STOCK_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ICategorieProduit } from 'app/shared/model/categorie-produit.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ICategorieProduit>;
type EntityArrayResponseType = HttpResponse<ICategorieProduit[]>;

@Injectable({ providedIn: 'root' })
export class CategorieProduitService {
    public resourceUrlSitfac = SERVER_API_STOCK_URL + 'api/categories';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }
    create(categorie: ICategorieProduit): Observable<EntityResponseType> {
        return this.http.post<ICategorieProduit>(this.resourceUrlSitfac, categorie, { headers: this.header, observe: 'response' });
    }

    update(categorie: ICategorieProduit): Observable<EntityResponseType> {
        return this.http.put<ICategorieProduit>(this.resourceUrlSitfac, categorie, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ICategorieProduit>(`${this.resourceUrlSitfac}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ICategorieProduit[]>(this.resourceUrlSitfac, { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrlSitfac}/${id}`, { headers: this.header, observe: 'response' });
    }
}
