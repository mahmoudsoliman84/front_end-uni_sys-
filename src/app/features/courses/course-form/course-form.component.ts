import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CoursesService } from '../../../services/courses.service';
import { CourseDTO } from '../../../models/course.model';

@Component({
  selector: 'app-course-form',
  templateUrl: './course-form.component.html',
  styleUrls: ['./course-form.component.scss']
})
export class CourseFormComponent implements OnInit {
  model: CourseDTO = { courseName: '', level: 1, facultyId: null, professorId: null };
  isEdit = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private coursesService: CoursesService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.coursesService.getById(+id).subscribe(data => this.model = data);
    }
  }

  save(): void {
    if (this.isEdit && this.model.courseId) {
      this.coursesService.update(this.model.courseId, this.model).subscribe(() => this.router.navigate(['/courses']));
    } else {
      this.coursesService.create(this.model).subscribe(() => this.router.navigate(['/courses']));
    }
  }
}


