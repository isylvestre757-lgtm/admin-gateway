import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IServicePrestationsMedicaments } from 'app/shared/model/service-prestations-medicaments.model';

type EntityResponseType = HttpResponse<IServiceOffert>;
type EntityResponseType2 = HttpResponse<IServicePrestationsMedicaments>;
type EntityArrayResponseType = HttpResponse<IServiceOffert[]>;

@Injectable({ providedIn: 'root' })
export class ServiceOffertService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/service-offerts';
    public resourceUrlDetails = SERVER_API_ADMIN_URL + 'api/service-offerts/details';
    public resourceUrlDetailsUpdate = SERVER_API_ADMIN_URL + 'api/service-offerts/details/update';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(serviceOffert: IServiceOffert): Observable<EntityResponseType> {
        return this.http.post<IServiceOffert>(this.resourceUrl, serviceOffert, { headers: this.header, observe: 'response' });
    }

    createServiceOffert(serviceOffert: IServicePrestationsMedicaments): Observable<EntityResponseType> {
        return this.http.post<IServiceOffert>(this.resourceUrlDetails, serviceOffert, { headers: this.header, observe: 'response' });
    }

    updateServiceOffert(serviceOffert: IServicePrestationsMedicaments): Observable<EntityResponseType> {
        return this.http.post<IServiceOffert>(this.resourceUrlDetailsUpdate, serviceOffert, { headers: this.header, observe: 'response' });
    }

    update(serviceOffert: IServiceOffert): Observable<EntityResponseType> {
        return this.http.put<IServiceOffert>(this.resourceUrl, serviceOffert, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IServiceOffert>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IServiceOffert[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    findDetailServiceOffert(serviceOffertId: number): Observable<EntityResponseType2> {
        return this.http.get<IServicePrestationsMedicaments>(`${this.resourceUrlDetails}/${serviceOffertId}`, {
            headers: this.header,
            observe: 'response'
        });
    }
}
