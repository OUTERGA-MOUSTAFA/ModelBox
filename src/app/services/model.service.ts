import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Database } from '../models/ai-model';

@Injectable({
  providedIn: 'root'
})

export class ModelService {

  private apiUrl =
    'https://simplonline-v3-prod.s3.eu-west-3.amazonaws.com/media/file/json/db-6b321b7ec6766663801728.json';

  constructor(private http: HttpClient) {}

  getModels(): Observable<Database> {
    return this.http.get<Database>(this.apiUrl);
  }
}