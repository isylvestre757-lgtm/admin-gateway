/* tslint:disable max-line-length */
import { TestBed, getTestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { take, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { PopulationService } from 'app/entities/population/population.service';
import { IPopulation, Population } from 'app/shared/model/population.model';

describe('Service Tests', () => {
    describe('Population Service', () => {
        let injector: TestBed;
        let service: PopulationService;
        let httpMock: HttpTestingController;
        let elemDefault: IPopulation;
        let currentDate: moment.Moment;
        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [HttpClientTestingModule]
            });
            injector = getTestBed();
            service = injector.get(PopulationService);
            httpMock = injector.get(HttpTestingController);
            currentDate = moment();

            elemDefault = new Population(0, currentDate, currentDate, 0, 0, 0, 0, 0, 0, 0, 0);
        });

        describe('Service methods', async () => {
            it('should find an element', async () => {
                const returnedFromService = Object.assign(
                    {
                        dateInsert: currentDate.format(DATE_FORMAT),
                        dateUpdate: currentDate.format(DATE_FORMAT)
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

            it('should create a Population', async () => {
                const returnedFromService = Object.assign(
                    {
                        id: 0,
                        dateInsert: currentDate.format(DATE_FORMAT),
                        dateUpdate: currentDate.format(DATE_FORMAT)
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        dateInsert: currentDate,
                        dateUpdate: currentDate
                    },
                    returnedFromService
                );
                service
                    .create(new Population(null))
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: expected }));
                const req = httpMock.expectOne({ method: 'POST' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should update a Population', async () => {
                const returnedFromService = Object.assign(
                    {
                        dateInsert: currentDate.format(DATE_FORMAT),
                        dateUpdate: currentDate.format(DATE_FORMAT),
                        userInsert: 1,
                        userUpdate: 1,
                        version: 1,
                        nbHomme: 1,
                        nbFemme: 1,
                        nbTotal: 1,
                        populCible: 1,
                        anneeRecensement: 1
                    },
                    elemDefault
                );

                const expected = Object.assign(
                    {
                        dateInsert: currentDate,
                        dateUpdate: currentDate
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

            it('should return a list of Population', async () => {
                const returnedFromService = Object.assign(
                    {
                        dateInsert: currentDate.format(DATE_FORMAT),
                        dateUpdate: currentDate.format(DATE_FORMAT),
                        userInsert: 1,
                        userUpdate: 1,
                        version: 1,
                        nbHomme: 1,
                        nbFemme: 1,
                        nbTotal: 1,
                        populCible: 1,
                        anneeRecensement: 1
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        dateInsert: currentDate,
                        dateUpdate: currentDate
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

            it('should delete a Population', async () => {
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
