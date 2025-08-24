import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentsService } from '../../../services/students.service';
import { StudentDTO } from '../../../models/student.model';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
  model: StudentDTO = { studentName: '', level: 1, facultyId: null };
  isEdit = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentsService: StudentsService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.studentsService.getById(+id).subscribe(data => this.model = data);
    }
  }

  save(): void {
    if (this.isEdit && this.model.studentId) {
      this.studentsService.update(this.model.studentId, this.model).subscribe(() => this.router.navigate(['/students']));
    } else {
      this.studentsService.create(this.model).subscribe(() => this.router.navigate(['/students']));
    }
  }
}


