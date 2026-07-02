import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  rootUrl = 'http://localhost:8080/api/todos';
  private http = inject(HttpClient);

  getTodos() {
    return this.http.get(this.rootUrl);
  }
}
