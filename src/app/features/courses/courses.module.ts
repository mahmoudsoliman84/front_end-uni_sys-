import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { CoursesListComponent } from './courses-list/courses-list.component';
import { CourseFormComponent } from './course-form/course-form.component';
import { FormsModule } from '@angular/forms';

const routes: Routes = [
  { path: '', component: CoursesListComponent },
  { path: 'new', component: CourseFormComponent },
  { path: ':id/edit', component: CourseFormComponent }
];

@NgModule({
  declarations: [CoursesListComponent, CourseFormComponent],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)]
})
export class CoursesModule {}


