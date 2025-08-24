import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { FacultyDTO } from '../models/faculty.model';

@Injectable({ providedIn: 'root' })
export class FacultiesService {
  private readonly baseUrl = `${environment.apiBaseUrl}/faculties`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<FacultyDTO[]> { 
    return this.http.get<FacultyDTO[]>(this.baseUrl); 
  }
  
  getById(id: number): Observable<FacultyDTO> { 
    return this.http.get<FacultyDTO>(`${this.baseUrl}/${id}`); 
  }
  
  // Note: Backend doesn't have search endpoint, so we'll filter client-side
  searchByName(name: string): Observable<FacultyDTO[]> { 
    // For now, get all and filter client-side since backend doesn't support search
    return this.http.get<FacultyDTO[]>(this.baseUrl); 
  }
  
  create(dto: FacultyDTO): Observable<FacultyDTO> { 
    return this.http.post<FacultyDTO>(this.baseUrl, dto); 
  }
  
  update(id: number, dto: FacultyDTO): Observable<FacultyDTO> { 
    return this.http.put<FacultyDTO>(`${this.baseUrl}/${id}`, dto); 
  }
  
  delete(id: number): Observable<void> { 
    return this.http.delete<void>(`${this.baseUrl}/${id}`); 
  }
}


