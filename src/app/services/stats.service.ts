import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { StudentsService } from './students.service';
import { FacultiesService } from './faculties.service';
import { CoursesService } from './courses.service';
import { ProfessorsService } from './professors.service';

export interface Stats {
  students: number;
  faculties: number;
  courses: number;
  professors: number;
}

@Injectable({
  providedIn: 'root'
})
export class StatsService {

  constructor(
    private studentsService: StudentsService,
    private facultiesService: FacultiesService,
    private coursesService: CoursesService,
    private professorsService: ProfessorsService
  ) {}

  getStats(): Observable<Stats> {
    return forkJoin({
      students: this.studentsService.getAll(),
      faculties: this.facultiesService.getAll(),
      courses: this.coursesService.getAll(),
      professors: this.professorsService.getAll()
    }).pipe(
      map(data => ({
        students: data.students.length,
        faculties: data.faculties.length,
        courses: data.courses.length,
        professors: data.professors.length
      }))
    );
  }
}
