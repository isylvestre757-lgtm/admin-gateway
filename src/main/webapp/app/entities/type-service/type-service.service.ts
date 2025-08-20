import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITypeService } from 'app/shared/model/type-service.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ITypeService>;
type EntityArrayResponseType = HttpResponse<ITypeService[]>;

@Injectable({ providedIn: 'root' })
export class TypeServiceService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/type-services';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(typeService: ITypeService): Observable<EntityResponseType> {
        return this.http.post<ITypeService>(this.resourceUrl, typeService, { headers: this.header, observe: 'response' });
    }

    update(typeService: ITypeService): Observable<EntityResponseType> {
        return this.http.put<ITypeService>(this.resourceUrl, typeService, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITypeService>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeService[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
