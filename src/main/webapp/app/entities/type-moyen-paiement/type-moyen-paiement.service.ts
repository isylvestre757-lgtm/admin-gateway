import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITypeMoyenPaiement } from 'app/shared/model/type-moyen-paiement.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ITypeMoyenPaiement>;
type EntityArrayResponseType = HttpResponse<ITypeMoyenPaiement[]>;

@Injectable({ providedIn: 'root' })
export class TypeMoyenPaiementService {
    public resourceUrl = SERVER_API_FINANCE_URL + 'api/type-moyen-paiements';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }
    create(typeMoyenPaiement: ITypeMoyenPaiement): Observable<EntityResponseType> {
        return this.http.post<ITypeMoyenPaiement>(this.resourceUrl, typeMoyenPaiement, { headers: this.header, observe: 'response' });
    }

    update(typeMoyenPaiement: ITypeMoyenPaiement): Observable<EntityResponseType> {
        return this.http.put<ITypeMoyenPaiement>(this.resourceUrl, typeMoyenPaiement, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITypeMoyenPaiement>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeMoyenPaiement[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
