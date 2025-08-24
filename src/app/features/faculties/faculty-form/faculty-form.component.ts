import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FacultiesService } from '../../../services/faculties.service';
import { FacultyDTO } from '../../../models/faculty.model';

@Component({
  selector: 'app-faculty-form',
  templateUrl: './faculty-form.component.html',
  styleUrls: ['./faculty-form.component.scss']
})
export class FacultyFormComponent implements OnInit {
  model: FacultyDTO = { facultyName: '' };
  isEdit = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private facultiesService: FacultiesService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.facultiesService.getById(+id).subscribe(data => this.model = data);
    }
  }

  save(): void {
    if (this.isEdit && this.model.facultyId) {
      this.facultiesService.update(this.model.facultyId, this.model).subscribe(() => this.router.navigate(['/faculties']));
    } else {
      this.facultiesService.create(this.model).subscribe(() => this.router.navigate(['/faculties']));
    }
  }
}


