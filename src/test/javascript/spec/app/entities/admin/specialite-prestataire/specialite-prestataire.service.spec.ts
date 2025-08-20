/* tslint:disable max-line-length */
import { TestBed, getTestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { take, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_TIME_FORMAT } from 'app/shared/constants/input.constants';
import { SpecialitePrestataireService } from 'app/entities/admin/specialite-prestataire/specialite-prestataire.service';
import { ISpecialitePrestataire, SpecialitePrestataire, EtatSpecialite } from 'app/shared/model/admin/specialite-prestataire.model';

describe('Service Tests', () => {
    describe('SpecialitePrestataire Service', () => {
        let injector: TestBed;
        let service: SpecialitePrestataireService;
        let httpMock: HttpTestingController;
        let elemDefault: ISpecialitePrestataire;
        let currentDate: moment.Moment;
        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [HttpClientTestingModule]
            });
            injector = getTestBed();
            service = injector.get(SpecialitePrestataireService);
            httpMock = injector.get(HttpTestingController);
            currentDate = moment();

            elemDefault = new SpecialitePrestataire(0, EtatSpecialite.ACTIF, currentDate, 0, currentDate, 0);
        });

        describe('Service methods', async () => {
            it('should find an element', async () => {
                const returnedFromService = Object.assign(
                    {
                        dateCreation: currentDate.format(DATE_TIME_FORMAT),
                        dateLastUpdate: currentDate.format(DATE_TIME_FORMAT)
                    },
                    elemDefault
                );
                service
                    .find(123)
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: elemDefault }));

                const req = httpMock.expectOne({ method: 'GET' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should create a SpecialitePrestataire', async () => {
                const returnedFromService = Object.assign(
                    {
                        id: 0,
                        dateCreation: currentDate.format(DATE_TIME_FORMAT),
                        dateLastUpdate: currentDate.format(DATE_TIME_FORMAT)
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        dateCreation: currentDate,
                        dateLastUpdate: currentDate
                    },
                    returnedFromService
                );
                service
                    .create(new SpecialitePrestataire(null))
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: expected }));
                const req = httpMock.expectOne({ method: 'POST' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should update a SpecialitePrestataire', async () => {
                const returnedFromService = Object.assign(
                    {
                        etat: 'BBBBBB',
                        dateCreation: currentDate.format(DATE_TIME_FORMAT),
                        idUserInsert: 1,
                        dateLastUpdate: currentDate.format(DATE_TIME_FORMAT),
                        idLastUserUpdate: 1
                    },
                    elemDefault
                );

                const expected = Object.assign(
                    {
                        dateCreation: currentDate,
                        dateLastUpdate: currentDate
                    },
                    returnedFromService
                );
                service
                    .update(expected)
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: expected }));
                const req = httpMock.expectOne({ method: 'PUT' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should return a list of SpecialitePrestataire', async () => {
                const returnedFromService = Object.assign(
                    {
                        etat: 'BBBBBB',
                        dateCreation: currentDate.format(DATE_TIME_FORMAT),
                        idUserInsert: 1,
                        dateLastUpdate: currentDate.format(DATE_TIME_FORMAT),
                        idLastUserUpdate: 1
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        dateCreation: currentDate,
                        dateLastUpdate: currentDate
                    },
                    returnedFromService
                );
                service
                    .query(expected)
                    .pipe(
                        take(1),
                        map(resp => resp.body)
                    )
                    .subscribe(body => expect(body).toContainEqual(expected));
                const req = httpMock.expectOne({ method: 'GET' });
                req.flush(JSON.stringify([returnedFromService]));
                httpMock.verify();
            });

            it('should delete a SpecialitePrestataire', async () => {
                const rxPromise = service.delete(123).subscribe(resp => expect(resp.ok));

                const req = httpMock.expectOne({ method: 'DELETE' });
                req.flush({ status: 200 });
            });
        });

        afterEach(() => {
            httpMock.verify();
        });
    });
});
