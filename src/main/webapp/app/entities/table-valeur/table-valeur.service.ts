import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ITableValeur>;
type EntityArrayResponseType = HttpResponse<ITableValeur[]>;

@Injectable({ providedIn: 'root' })
export class TableValeurService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/table-valeurs';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(tableValeur: ITableValeur): Observable<EntityResponseType> {
        return this.http.post<ITableValeur>(this.resourceUrl, tableValeur, { headers: this.header, observe: 'response' });
    }

    update(tableValeur: ITableValeur): Observable<EntityResponseType> {
        return this.http.put<ITableValeur>(this.resourceUrl, tableValeur, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITableValeur>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITableValeur[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
    findPays(): Observable<EntityArrayResponseType> {
        return this.http.get<ITableValeur[]>(`${this.resourceUrl}/pays`, { headers: this.header, observe: 'response' });
    }

    findCategoriePrestatire(): Observable<EntityArrayResponseType> {
        return this.http.get<ITableValeur[]>(`${this.resourceUrl}/categorie-prestataire`, { headers: this.header, observe: 'response' });
    }

    findModePrestatire(): Observable<EntityArrayResponseType> {
        return this.http.get<ITableValeur[]>(`${this.resourceUrl}/mode-prestataire`, { headers: this.header, observe: 'response' });
    }

    findCategoriePrestation(): Observable<EntityArrayResponseType> {
        return this.http.get<ITableValeur[]>(`${this.resourceUrl}/categorie-prestation`, { headers: this.header, observe: 'response' });
    }

    findNiveauPyramide(): Observable<EntityArrayResponseType> {
        return this.http.get<ITableValeur[]>(`${this.resourceUrl}/niveau-pyramide`, { headers: this.header, observe: 'response' });
    }

    findLongueurMDP(): Observable<EntityArrayResponseType> {
        return this.http.get<ITableValeur[]>(`${this.resourceUrl}/longueur-password`, { headers: this.header, observe: 'response' });
    }
}
