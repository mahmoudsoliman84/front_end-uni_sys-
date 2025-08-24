import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { StudentDTO } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentsService {
  private readonly baseUrl = `${environment.apiBaseUrl}/students`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<StudentDTO[]> { 
    return this.http.get<StudentDTO[]>(this.baseUrl); 
  }
  
  getById(id: number): Observable<StudentDTO> { 
    return this.http.get<StudentDTO>(`${this.baseUrl}/${id}`); 
  }
  
  // Note: Backend doesn't have search endpoint, so we'll filter client-side
  searchByName(name: string): Observable<StudentDTO[]> { 
    // For now, get all and filter client-side since backend doesn't support search
    return this.http.get<StudentDTO[]>(this.baseUrl); 
  }
  
  create(dto: StudentDTO): Observable<StudentDTO> { 
    return this.http.post<StudentDTO>(this.baseUrl, dto); 
  }
  
  update(id: number, dto: StudentDTO): Observable<StudentDTO> { 
    return this.http.put<StudentDTO>(`${this.baseUrl}/${id}`, dto); 
  }
  
  delete(id: number): Observable<void> { 
    return this.http.delete<void>(`${this.baseUrl}/${id}`); 
  }
}


