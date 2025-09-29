import { HttpClient, HttpClientModule  } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Task } from '../interfaces/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private endpoint : string = environment.endPoint;
  private apiUrl : string = this.endpoint + "Task/";

  constructor(private http : HttpClient) { }

  getList(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl + 'list');
  }

    add(request : Task): Observable<Task> {
    return this.http.post<Task>(this.apiUrl + 'add', request);
  }

      delete(taskId : number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}delete/${taskId}`);
  }
}
