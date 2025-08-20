import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { AuthServerProvider } from 'app/core';
import { InfosPrestataireDto } from 'app/shared/dto/infosPrestataireDto';

type EntityResponseType = HttpResponse<IPrestataire>;
type EntityArrayResponseType = HttpResponse<IPrestataire[]>;
type EntityArrayResponseTypeInfosPrestataire = HttpResponse<InfosPrestataireDto[]>;

@Injectable({ providedIn: 'root' })
export class PrestataireService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/prestataires';
    public resourceUrlSearchPrestataire = SERVER_API_ADMIN_URL + 'api/prestataires/search';
    public resourceUrlList = SERVER_API_ADMIN_URL + 'api/prestataires/list';
    public resourceUrlPrestataireByLibelle = SERVER_API_ADMIN_URL + 'api/prestataires/libelle';
    public resourceUrlInfosPrestataireByLibelle = SERVER_API_ADMIN_URL + 'api/prestataires/infos/libelle';
    public resourceUrlInfosPrestataire = SERVER_API_ADMIN_URL + 'api/prestataires/infos';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(prestataire: IPrestataire): Observable<EntityResponseType> {
        return this.http.post<IPrestataire>(this.resourceUrl, prestataire, { headers: this.header, observe: 'response' });
    }

    update(prestataire: IPrestataire): Observable<EntityResponseType> {
        return this.http.put<IPrestataire>(this.resourceUrl, prestataire, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IPrestataire>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IPrestataire[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    queryList(): Observable<EntityArrayResponseType> {
        return this.http.get<IPrestataire[]>(this.resourceUrlList, { headers: this.header, observe: 'response' });
    }

    querySearch(motCle: string, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IPrestataire[]>(`${this.resourceUrlSearchPrestataire}?motCle=${motCle}`, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    queryPrestatairesByLibelle(libelle: string): Observable<EntityArrayResponseType> {
        return this.http.get<any[]>(`${this.resourceUrlPrestataireByLibelle}?libelle=${libelle}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    findInfosPrestatairesByLibelle(libelle: string): Observable<EntityArrayResponseTypeInfosPrestataire> {
        return this.http.get<any[]>(`${this.resourceUrlInfosPrestataireByLibelle}?libelle=${libelle}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    findInfosPrestataires(): Observable<EntityArrayResponseTypeInfosPrestataire> {
        return this.http.get<InfosPrestataireDto[]>(`${this.resourceUrlInfosPrestataire}`, {
            headers: this.header,
            observe: 'response'
        });
    }
}
