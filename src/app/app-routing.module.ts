import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'students', pathMatch: 'full' },
  { path: 'students', loadChildren: () => import('./features/students/students.module').then(m => m.StudentsModule) },
  { path: 'professors', loadChildren: () => import('./features/professors/professors.module').then(m => m.ProfessorsModule) },
  { path: 'faculties', loadChildren: () => import('./features/faculties/faculties.module').then(m => m.FacultiesModule) },
  { path: 'courses', loadChildren: () => import('./features/courses/courses.module').then(m => m.CoursesModule) },
  { path: 'enrollments', loadChildren: () => import('./features/enrollments/enrollments.module').then(m => m.EnrollmentsModule) },
  { path: 'grades', loadChildren: () => import('./features/grades/grades.module').then(m => m.GradesModule) },
  { path: '**', redirectTo: 'students' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
