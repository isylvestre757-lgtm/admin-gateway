import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITypeBilletage } from 'app/shared/model/type-billetage.model';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';

type EntityResponseType = HttpResponse<ITypeBilletage>;
type EntityArrayResponseType = HttpResponse<ITypeBilletage[]>;

@Injectable({ providedIn: 'root' })
export class TypeBilletageService {
    private header: HttpHeaders;
    //public resourceUrl = SERVER_API_URL + 'api/type-billetages';
    public resourceUrl = SERVER_API_FINANCE_URL + 'api/type-billetages';

    //constructor(protected http: HttpClient) {}
    constructor(private $localStorage: LocalStorageService, private $sessionStorage: SessionStorageService, protected http: HttpClient) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }
    getToken() {
        return this.$localStorage.retrieve('authenticationToken') || this.$sessionStorage.retrieve('authenticationToken');
    }

    create(typeBilletage: ITypeBilletage): Observable<EntityResponseType> {
        return this.http.post<ITypeBilletage>(this.resourceUrl, typeBilletage, { headers: this.header, observe: 'response' });
    }

    update(typeBilletage: ITypeBilletage): Observable<EntityResponseType> {
        return this.http.put<ITypeBilletage>(this.resourceUrl, typeBilletage, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITypeBilletage>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeBilletage[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
