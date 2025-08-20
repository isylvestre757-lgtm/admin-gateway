import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ICategorieOperation } from 'app/shared/model/categorie-operation.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ICategorieOperation>;
type EntityArrayResponseType = HttpResponse<ICategorieOperation[]>;

@Injectable({ providedIn: 'root' })
export class CategorieOperationService {
    public resourceUrl = SERVER_API_FINANCE_URL + 'api/categorie-operations';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(categorieOperation: ICategorieOperation): Observable<EntityResponseType> {
        return this.http.post<ICategorieOperation>(this.resourceUrl, categorieOperation, { headers: this.header, observe: 'response' });
    }

    update(categorieOperation: ICategorieOperation): Observable<EntityResponseType> {
        return this.http.put<ICategorieOperation>(this.resourceUrl, categorieOperation, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ICategorieOperation>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ICategorieOperation[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
