import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IAction } from 'app/shared/model/action.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IAction>;
type EntityArrayResponseType = HttpResponse<IAction[]>;

@Injectable({ providedIn: 'root' })
export class ActionService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/actions';
    public resourceUrlSortAction = SERVER_API_ADMIN_URL + 'api/actions/sort';
    public resourceUrlActionCategorie = SERVER_API_ADMIN_URL + 'api/actions/categorie';

    private header: HttpHeaders;
    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(action: IAction): Observable<EntityResponseType> {
        return this.http.post<IAction>(this.resourceUrl, action, { headers: this.header, observe: 'response' });
    }

    update(action: IAction): Observable<EntityResponseType> {
        return this.http.put<IAction>(this.resourceUrl, action, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IAction>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IAction[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    querySort(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IAction[]>(this.resourceUrlSortAction, { params: options, headers: this.header, observe: 'response' });
    }

    queryCategorie(categorieId): Observable<EntityArrayResponseType> {
        return this.http.get<IAction[]>(`${this.resourceUrlActionCategorie}?categorieId=${categorieId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
