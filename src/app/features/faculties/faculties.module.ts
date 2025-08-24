import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FacultiesListComponent } from './faculties-list/faculties-list.component';
import { FacultyFormComponent } from './faculty-form/faculty-form.component';
import { FormsModule } from '@angular/forms';

const routes: Routes = [
  { path: '', component: FacultiesListComponent },
  { path: 'new', component: FacultyFormComponent },
  { path: ':id/edit', component: FacultyFormComponent }
];

@NgModule({
  declarations: [FacultiesListComponent, FacultyFormComponent],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)]
})
export class FacultiesModule {}


