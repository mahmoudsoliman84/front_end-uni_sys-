import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { GradesService } from '../../../services/grades.service';
import { EnrollmentsService } from '../../../services/enrollments.service';
import { StudentsService } from '../../../services/students.service';
import { CoursesService } from '../../../services/courses.service';
import { GradeDTO } from '../../../models/grade.model';
import { EnrollmentDTO } from '../../../models/enrollment.model';
import { StudentDTO } from '../../../models/student.model';
import { CourseDTO } from '../../../models/course.model';

@Component({
  selector: 'app-grade-form',
  templateUrl: './grade-form.component.html',
  styleUrls: ['./grade-form.component.scss']
})
export class GradeFormComponent implements OnInit {
  gradeForm: FormGroup;
  enrollments: EnrollmentDTO[] = [];
  students: StudentDTO[] = [];
  courses: CourseDTO[] = [];
  loading = false;
  isEditMode = false;
  gradeId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private gradesService: GradesService,
    private enrollmentsService: EnrollmentsService,
    private studentsService: StudentsService,
    private coursesService: CoursesService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.gradeForm = this.fb.group({
      enrollmentId: ['', Validators.required],
      grade: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
      gradeDate: [new Date().toISOString().split('T')[0], Validators.required],
      comments: ['']
    });
  }

  ngOnInit(): void {
    this.loadEnrollments();
    this.loadStudents();
    this.loadCourses();
    
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.gradeId = +id;
      this.loadGrade(this.gradeId);
    }
  }

  loadEnrollments(): void {
    this.enrollmentsService.getAll().subscribe({
      next: (data) => {
        this.enrollments = data;
      },
      error: (error) => {
        console.error('Error loading enrollments:', error);
      }
    });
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

  loadGrade(id: number): void {
    this.loading = true;
    this.gradesService.getById(id).subscribe({
      next: (data) => {
        this.gradeForm.patchValue({
          enrollmentId: data.enrollmentId,
          grade: data.grade,
          gradeDate: data.gradeDate ? new Date(data.gradeDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
          comments: data.comments || ''
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading grade:', error);
        this.loading = false;
      }
    });
  }

  getStudentName(enrollmentId: number): string {
    const enrollment = this.enrollments.find(e => e.enrollmentId === enrollmentId);
    if (!enrollment) return 'Unknown Student';
    
    const student = this.students.find(s => s.studentId === enrollment.studentId);
    return student?.studentName || 'Unknown Student';
  }

  getCourseName(enrollmentId: number): string {
    const enrollment = this.enrollments.find(e => e.enrollmentId === enrollmentId);
    if (!enrollment) return 'Unknown Course';
    
    const course = this.courses.find(c => c.courseId === enrollment.courseId);
    return course?.courseName || 'Unknown Course';
  }

  onSubmit(): void {
    if (this.gradeForm.valid) {
      this.loading = true;
      const gradeData: GradeDTO = this.gradeForm.value;
      
      if (this.isEditMode && this.gradeId) {
        this.gradesService.update(this.gradeId, gradeData).subscribe({
          next: () => {
            this.loading = false;
            alert('Grade updated successfully!');
            this.router.navigate(['/grades']);
          },
          error: (error) => {
            console.error('Error updating grade:', error);
            this.loading = false;
            alert('Error updating grade. Please try again.');
          }
        });
      } else {
        this.gradesService.create(gradeData).subscribe({
          next: () => {
            this.loading = false;
            alert('Grade created successfully!');
            this.router.navigate(['/grades']);
          },
          error: (error) => {
            console.error('Error creating grade:', error);
            this.loading = false;
            alert('Error creating grade. Please try again.');
          }
        });
      }
    }
  }

  onCancel(): void {
    this.router.navigate(['/grades']);
  }
}
