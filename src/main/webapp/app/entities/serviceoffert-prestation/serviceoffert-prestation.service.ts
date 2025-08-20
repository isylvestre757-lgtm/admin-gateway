import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IServiceoffertPrestation } from 'app/shared/model/serviceoffert-prestation.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';

type EntityResponseType = HttpResponse<IServiceoffertPrestation>;
type EntityArrayResponseType = HttpResponse<IServiceoffertPrestation[]>;

@Injectable({ providedIn: 'root' })
export class ServiceoffertPrestationService {
    public resourceUrl = SERVER_API_URL + 'api/serviceoffert-prestations';

    public resourceUrlPrestationsByServiceOffert = SERVER_API_ADMIN_URL + 'api/serviceoffert-prestations/serviceoffert';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    queryPrestationsByServiceOffert(serviceoffertId: number, idPrestations: string): Observable<EntityArrayResponseType> {
        return this.http.get<any[]>(
            `${this.resourceUrlPrestationsByServiceOffert}?serviceoffertId=${serviceoffertId}&idPrestations=${idPrestations}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    create(serviceoffertPrestation: IServiceoffertPrestation): Observable<EntityResponseType> {
        return this.http.post<IServiceoffertPrestation>(this.resourceUrl, serviceoffertPrestation, { observe: 'response' });
    }

    update(serviceoffertPrestation: IServiceoffertPrestation): Observable<EntityResponseType> {
        return this.http.put<IServiceoffertPrestation>(this.resourceUrl, serviceoffertPrestation, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IServiceoffertPrestation>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IServiceoffertPrestation[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
