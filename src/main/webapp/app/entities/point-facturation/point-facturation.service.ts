import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IPointFacturation } from 'app/shared/model/point-facturation.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IPointFacturation>;
type EntityArrayResponseType = HttpResponse<IPointFacturation[]>;

@Injectable({ providedIn: 'root' })
export class PointFacturationService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/point-facturations';
    public resourcePfByUserUrl = SERVER_API_ADMIN_URL + 'api/point-facturations/user';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(pointFacturation: IPointFacturation): Observable<EntityResponseType> {
        return this.http.post<IPointFacturation>(this.resourceUrl, pointFacturation, { headers: this.header, observe: 'response' });
    }

    update(pointFacturation: IPointFacturation): Observable<EntityResponseType> {
        return this.http.put<IPointFacturation>(this.resourceUrl, pointFacturation, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IPointFacturation>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IPointFacturation[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    findPointFacturationByUserID(userId: number): Observable<EntityResponseType> {
        return this.http.get<IPointFacturation>(`${this.resourcePfByUserUrl}?userId=${userId}`, {
            headers: this.header,
            observe: 'response'
        });
    }
}
