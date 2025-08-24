import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ProfessorsListComponent } from './professors-list/professors-list.component';
import { ProfessorFormComponent } from './professor-form/professor-form.component';
import { FormsModule } from '@angular/forms';

const routes: Routes = [
  { path: '', component: ProfessorsListComponent },
  { path: 'new', component: ProfessorFormComponent },
  { path: ':id/edit', component: ProfessorFormComponent }
];

@NgModule({
  declarations: [ProfessorsListComponent, ProfessorFormComponent],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)]
})
export class ProfessorsModule {}


