import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EnrollmentsListComponent } from './enrollments-list/enrollments-list.component';
import { EnrollmentFormComponent } from './enrollment-form/enrollment-form.component';

const routes: Routes = [
  { path: '', component: EnrollmentsListComponent },
  { path: 'new', component: EnrollmentFormComponent },
  { path: ':id/edit', component: EnrollmentFormComponent }
];

@NgModule({
  declarations: [
    EnrollmentsListComponent,
    EnrollmentFormComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class EnrollmentsModule { }
