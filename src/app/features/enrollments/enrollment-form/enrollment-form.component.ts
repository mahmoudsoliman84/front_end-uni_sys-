import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EnrollmentsService } from '../../../services/enrollments.service';
import { StudentsService } from '../../../services/students.service';
import { CoursesService } from '../../../services/courses.service';
import { EnrollmentDTO } from '../../../models/enrollment.model';
import { StudentDTO } from '../../../models/student.model';
import { CourseDTO } from '../../../models/course.model';

@Component({
  selector: 'app-enrollment-form',
  templateUrl: './enrollment-form.component.html',
  styleUrls: ['./enrollment-form.component.scss']
})
export class EnrollmentFormComponent implements OnInit {
  enrollmentForm: FormGroup;
  students: StudentDTO[] = [];
  courses: CourseDTO[] = [];
  loading = false;
  isEditMode = false;
  enrollmentId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private enrollmentsService: EnrollmentsService,
    private studentsService: StudentsService,
    private coursesService: CoursesService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.enrollmentForm = this.fb.group({
      studentId: ['', Validators.required],
      courseId: ['', Validators.required],
      enrollmentDate: [new Date().toISOString().split('T')[0], Validators.required],
      status: ['Active', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadStudents();
    this.loadCourses();
    
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.enrollmentId = +id;
      this.loadEnrollment(this.enrollmentId);
    }
  }

  loadStudents(): void {
    this.studentsService.getAll().subscribe({
      next: (data) => {
        this.students = data;
      },
      error: (error) => {
        console.error('Error loading students:', error);
      }
    });
  }

  loadCourses(): void {
    this.coursesService.getAll().subscribe({
      next: (data) => {
        this.courses = data;
      },
      error: (error) => {
        console.error('Error loading courses:', error);
      }
    });
  }

  loadEnrollment(id: number): void {
    this.loading = true;
    this.enrollmentsService.getById(id).subscribe({
      next: (data) => {
        this.enrollmentForm.patchValue({
          studentId: data.studentId,
          courseId: data.courseId,
          enrollmentDate: data.enrollmentDate ? new Date(data.enrollmentDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
          status: data.status || 'Active'
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading enrollment:', error);
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.enrollmentForm.valid) {
      this.loading = true;
      const enrollmentData: EnrollmentDTO = this.enrollmentForm.value;
      
      if (this.isEditMode && this.enrollmentId) {
        this.enrollmentsService.update(this.enrollmentId, enrollmentData).subscribe({
          next: () => {
            this.loading = false;
            alert('Enrollment updated successfully!');
            this.router.navigate(['/enrollments']);
          },
          error: (error) => {
            console.error('Error updating enrollment:', error);
            this.loading = false;
            alert('Error updating enrollment. Please try again.');
          }
        });
      } else {
        this.enrollmentsService.create(enrollmentData).subscribe({
          next: () => {
            this.loading = false;
            alert('Enrollment created successfully!');
            this.router.navigate(['/enrollments']);
          },
          error: (error) => {
            console.error('Error creating enrollment:', error);
            this.loading = false;
            alert('Error creating enrollment. Please try again.');
          }
        });
      }
    }
  }

  onCancel(): void {
    this.router.navigate(['/enrollments']);
  }
}
