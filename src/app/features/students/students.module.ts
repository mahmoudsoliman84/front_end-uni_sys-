import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { StudentsListComponent } from './students-list/students-list.component';
import { StudentFormComponent } from './student-form/student-form.component';
import { FormsModule } from '@angular/forms';

const routes: Routes = [
  { path: '', component: StudentsListComponent },
  { path: 'new', component: StudentFormComponent },
  { path: ':id/edit', component: StudentFormComponent }
];

@NgModule({
  declarations: [StudentsListComponent, StudentFormComponent],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)]
})
export class StudentsModule {}


