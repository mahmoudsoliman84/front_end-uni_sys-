import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { EnrollmentDTO } from '../models/enrollment.model';

@Injectable({ providedIn: 'root' })
export class EnrollmentsService {
  private readonly baseUrl = `${environment.apiBaseUrl}/enrollments`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<EnrollmentDTO[]> { 
    return this.http.get<EnrollmentDTO[]>(this.baseUrl); 
  }
  
  getById(id: number): Observable<EnrollmentDTO> { 
    return this.http.get<EnrollmentDTO>(`${this.baseUrl}/${id}`); 
  }
  
  getByStudentId(studentId: number): Observable<EnrollmentDTO[]> { 
    return this.http.get<EnrollmentDTO[]>(`${this.baseUrl}/student/${studentId}`); 
  }
  
  getByCourseId(courseId: number): Observable<EnrollmentDTO[]> { 
    return this.http.get<EnrollmentDTO[]>(`${this.baseUrl}/course/${courseId}`); 
  }
  
  create(dto: EnrollmentDTO): Observable<EnrollmentDTO> { 
    return this.http.post<EnrollmentDTO>(this.baseUrl, dto); 
  }
  
  update(id: number, dto: EnrollmentDTO): Observable<EnrollmentDTO> { 
    return this.http.put<EnrollmentDTO>(`${this.baseUrl}/${id}`, dto); 
  }
  
  delete(id: number): Observable<void> { 
    return this.http.delete<void>(`${this.baseUrl}/${id}`); 
  }
}
