import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { GradeDTO } from '../models/grade.model';

@Injectable({ providedIn: 'root' })
export class GradesService {
  private readonly baseUrl = `${environment.apiBaseUrl}/grades`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<GradeDTO[]> { 
    return this.http.get<GradeDTO[]>(this.baseUrl); 
  }
  
  getById(id: number): Observable<GradeDTO> { 
    return this.http.get<GradeDTO>(`${this.baseUrl}/${id}`); 
  }
  
  getByEnrollmentId(enrollmentId: number): Observable<GradeDTO[]> { 
    return this.http.get<GradeDTO[]>(`${this.baseUrl}/enrollment/${enrollmentId}`); 
  }
  
  getByStudentId(studentId: number): Observable<GradeDTO[]> { 
    return this.http.get<GradeDTO[]>(`${this.baseUrl}/student/${studentId}`); 
  }
  
  getByCourseId(courseId: number): Observable<GradeDTO[]> { 
    return this.http.get<GradeDTO[]>(`${this.baseUrl}/course/${courseId}`); 
  }
  
  create(dto: GradeDTO): Observable<GradeDTO> { 
    return this.http.post<GradeDTO>(this.baseUrl, dto); 
  }
  
  update(id: number, dto: GradeDTO): Observable<GradeDTO> { 
    return this.http.put<GradeDTO>(`${this.baseUrl}/${id}`, dto); 
  }
  
  delete(id: number): Observable<void> { 
    return this.http.delete<void>(`${this.baseUrl}/${id}`); 
  }
}
