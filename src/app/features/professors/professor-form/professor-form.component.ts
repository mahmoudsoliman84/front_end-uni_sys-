import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProfessorsService } from '../../../services/professors.service';
import { ProfessorDTO } from '../../../models/professor.model';

@Component({
  selector: 'app-professor-form',
  templateUrl: './professor-form.component.html',
  styleUrls: ['./professor-form.component.scss']
})
export class ProfessorFormComponent implements OnInit {
  model: ProfessorDTO = { professorName: '', facultyId: null };
  isEdit = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private professorsService: ProfessorsService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.professorsService.getById(+id).subscribe(data => this.model = data);
    }
  }

  save(): void {
    if (this.isEdit && this.model.professorId) {
      this.professorsService.update(this.model.professorId, this.model).subscribe(() => this.router.navigate(['/professors']));
    } else {
      this.professorsService.create(this.model).subscribe(() => this.router.navigate(['/professors']));
    }
  }
}


