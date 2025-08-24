import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CourseDTO } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class CoursesService {
  private readonly baseUrl = `${environment.apiBaseUrl}/courses`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<CourseDTO[]> { 
    return this.http.get<CourseDTO[]>(this.baseUrl); 
  }
  
  getById(id: number): Observable<CourseDTO> { 
    return this.http.get<CourseDTO>(`${this.baseUrl}/${id}`); 
  }
  
  // Note: Backend doesn't have search endpoint, so we'll filter client-side
  searchByName(name: string): Observable<CourseDTO[]> { 
    // For now, get all and filter client-side since backend doesn't support search
    return this.http.get<CourseDTO[]>(this.baseUrl); 
  }
  
  create(dto: CourseDTO): Observable<CourseDTO> { 
    return this.http.post<CourseDTO>(this.baseUrl, dto); 
  }
  
  update(id: number, dto: CourseDTO): Observable<CourseDTO> { 
    return this.http.put<CourseDTO>(`${this.baseUrl}/${id}`, dto); 
  }
  
  delete(id: number): Observable<void> { 
    return this.http.delete<void>(`${this.baseUrl}/${id}`); 
  }
}


