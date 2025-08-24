import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { GradesListComponent } from './grades-list/grades-list.component';
import { GradeFormComponent } from './grade-form/grade-form.component';

const routes: Routes = [
  { path: '', component: GradesListComponent },
  { path: 'new', component: GradeFormComponent },
  { path: ':id/edit', component: GradeFormComponent }
];

@NgModule({
  declarations: [
    GradesListComponent,
    GradeFormComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class GradesModule { }
