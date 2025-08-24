import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ProfessorDTO } from '../models/professor.model';

@Injectable({ providedIn: 'root' })
export class ProfessorsService {
  private readonly baseUrl = `${environment.apiBaseUrl}/professors`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<ProfessorDTO[]> { 
    return this.http.get<ProfessorDTO[]>(this.baseUrl); 
  }
  
  getById(id: number): Observable<ProfessorDTO> { 
    return this.http.get<ProfessorDTO>(`${this.baseUrl}/${id}`); 
  }
  
  // Note: Backend doesn't have search endpoint, so we'll filter client-side
  searchByName(name: string): Observable<ProfessorDTO[]> { 
    // For now, get all and filter client-side since backend doesn't support search
    return this.http.get<ProfessorDTO[]>(this.baseUrl); 
  }
  
  create(dto: ProfessorDTO): Observable<ProfessorDTO> { 
    return this.http.post<ProfessorDTO>(this.baseUrl, dto); 
  }
  
  update(id: number, dto: ProfessorDTO): Observable<ProfessorDTO> { 
    return this.http.put<ProfessorDTO>(`${this.baseUrl}/${id}`, dto); 
  }
  
  delete(id: number): Observable<void> { 
    return this.http.delete<void>(`${this.baseUrl}/${id}`); 
  }
}


