import { Component, OnInit } from '@angular/core';
import { EnrollmentsService } from '../../../services/enrollments.service';
import { StudentsService } from '../../../services/students.service';
import { CoursesService } from '../../../services/courses.service';
import { EnrollmentDTO } from '../../../models/enrollment.model';
import { StudentDTO } from '../../../models/student.model';
import { CourseDTO } from '../../../models/course.model';

@Component({
  selector: 'app-enrollments-list',
  templateUrl: './enrollments-list.component.html',
  styleUrls: ['./enrollments-list.component.scss']
})
export class EnrollmentsListComponent implements OnInit {
  enrollments: EnrollmentDTO[] = [];
  filteredEnrollments: EnrollmentDTO[] = [];
  students: StudentDTO[] = [];
  courses: CourseDTO[] = [];
  search = '';
  loading = false;

  constructor(
    private enrollmentsService: EnrollmentsService,
    private studentsService: StudentsService,
    private coursesService: CoursesService
  ) {}

  ngOnInit(): void {
    this.load();
    this.loadStudents();
    this.loadCourses();
  }

  load(): void {
    this.loading = true;
    this.enrollmentsService.getAll().subscribe({
      next: (data) => {
        this.enrollments = data;
        this.filteredEnrollments = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading enrollments:', error);
        this.loading = false;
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

  onSearch(): void {
    if (!this.search.trim()) { 
      this.filteredEnrollments = this.enrollments;
      return; 
    }
    
    const searchTerm = this.search.toLowerCase();
    this.filteredEnrollments = this.enrollments.filter(enrollment => {
      const student = this.students.find(s => s.studentId === enrollment.studentId);
      const course = this.courses.find(c => c.courseId === enrollment.courseId);
      
      return (student?.studentName.toLowerCase().includes(searchTerm) ||
              course?.courseName.toLowerCase().includes(searchTerm));
    });
  }

  getStudentName(studentId: number): string {
    const student = this.students.find(s => s.studentId === studentId);
    return student?.studentName || 'Unknown Student';
  }

  getCourseName(courseId: number): string {
    const course = this.courses.find(c => c.courseId === courseId);
    return course?.courseName || 'Unknown Course';
  }

  deleteEnrollment(enrollmentId: number | undefined): void {
    if (!enrollmentId) {
      console.error('Enrollment ID is undefined');
      return;
    }
    
    if (confirm('Are you sure you want to delete this enrollment?')) {
      this.loading = true;
      this.enrollmentsService.delete(enrollmentId).subscribe({
        next: () => {
          // Remove from both arrays
          this.enrollments = this.enrollments.filter(e => e.enrollmentId !== enrollmentId);
          this.filteredEnrollments = this.filteredEnrollments.filter(e => e.enrollmentId !== enrollmentId);
          this.loading = false;
          alert('Enrollment deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting enrollment:', error);
          this.loading = false;
          alert('Error deleting enrollment. Please try again.');
        }
      });
    }
  }
}
