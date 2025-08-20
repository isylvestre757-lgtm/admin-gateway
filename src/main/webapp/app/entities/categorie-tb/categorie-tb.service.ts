import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { createRequestOption } from 'app/shared';
import { ICategorieTB } from 'app/shared/model/categorie-tb.model';
import { AuthServerProvider } from 'app/core';
import { SERVER_API_ADMIN_URL } from 'app/app.constants';

type EntityResponseType = HttpResponse<ICategorieTB>;
type EntityArrayResponseType = HttpResponse<ICategorieTB[]>;

@Injectable({ providedIn: 'root' })
export class CategorieTBService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/categoriesTB';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }
    create(categorieTB: ICategorieTB): Observable<EntityResponseType> {
        console.log('this.resourceUrl', this.resourceUrl);
        return this.http.post<ICategorieTB>(this.resourceUrl, categorieTB, { headers: this.header, observe: 'response' });
    }

    update(categorieTB: ICategorieTB): Observable<EntityResponseType> {
        return this.http.put<ICategorieTB>(this.resourceUrl, categorieTB, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ICategorieTB>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ICategorieTB[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
