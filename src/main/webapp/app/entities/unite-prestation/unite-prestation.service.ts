import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IUnitePrestationsMedicaments } from 'app/shared/model/unite-prestations-medicaments.model';
import { IPrestation } from 'app/shared/model/prestation.model';

type EntityResponseType = HttpResponse<IUnitePrestation>;
type EntityResponseType2 = HttpResponse<IUnitePrestationsMedicaments>;
type EntityArrayResponseType = HttpResponse<IUnitePrestation[]>;
type EntityArrayResponsePrestationType = HttpResponse<IPrestation[]>;
@Injectable({ providedIn: 'root' })
export class UnitePrestationService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/unite-prestations';
    public resourceUrlDetails = SERVER_API_ADMIN_URL + 'api/unite-prestations/details';
    public resourceUrlDetailsUpdate = SERVER_API_ADMIN_URL + 'api/unite-prestations/details/update';

    public resourceUrlSearchPrestation = SERVER_API_ADMIN_URL + 'api/prestations/search';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(unitePrestation: IUnitePrestation): Observable<EntityResponseType> {
        return this.http.post<IUnitePrestation>(this.resourceUrl, unitePrestation, { headers: this.header, observe: 'response' });
    }

    createUnitePrestation(unitePrestation: IUnitePrestationsMedicaments): Observable<EntityResponseType> {
        return this.http.post<IUnitePrestation>(this.resourceUrlDetails, unitePrestation, { headers: this.header, observe: 'response' });
    }

    updateUnitePrestation(unitePrestation: IUnitePrestationsMedicaments): Observable<EntityResponseType> {
        return this.http.post<IUnitePrestation>(this.resourceUrlDetailsUpdate, unitePrestation, {
            headers: this.header,
            observe: 'response'
        });
    }

    querySearch(motCle: string, req?: any): Observable<EntityArrayResponsePrestationType> {
        const options = createRequestOption(req);
        return this.http.get<IPrestation[]>(`${this.resourceUrlSearchPrestation}?motCle=${motCle}`, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    update(unitePrestation: IUnitePrestation): Observable<EntityResponseType> {
        return this.http.put<IUnitePrestation>(this.resourceUrl, unitePrestation, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IUnitePrestation>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IUnitePrestation[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    findDetailUnitePrestation(unitePrestationId: number): Observable<EntityResponseType2> {
        console.log('unitePrestationId', `${this.resourceUrlDetails}/${unitePrestationId}`);

        return this.http.get<IUnitePrestationsMedicaments>(`${this.resourceUrlDetails}/${unitePrestationId}`, {
            headers: this.header,
            observe: 'response'
        });
    }
}
