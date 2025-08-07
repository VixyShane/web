import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BabeData } from './babe-data.model';


import {environment} from '../../environments/environment';

const server = environment.server;
@Injectable({ providedIn: 'root' })
export class DataService {
  constructor(private http: HttpClient) {}

  getBabeData(user: string): Observable<BabeData> {
    return this.http.get<BabeData>(`${server}${user}/data`);
  }
}
