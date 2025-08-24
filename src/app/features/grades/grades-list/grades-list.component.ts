import { Component, OnInit } from '@angular/core';
import { GradesService } from '../../../services/grades.service';
import { EnrollmentsService } from '../../../services/enrollments.service';
import { StudentsService } from '../../../services/students.service';
import { CoursesService } from '../../../services/courses.service';
import { GradeDTO } from '../../../models/grade.model';
import { EnrollmentDTO } from '../../../models/enrollment.model';
import { StudentDTO } from '../../../models/student.model';
import { CourseDTO } from '../../../models/course.model';

@Component({
  selector: 'app-grades-list',
  templateUrl: './grades-list.component.html',
  styleUrls: ['./grades-list.component.scss']
})
export class GradesListComponent implements OnInit {
  grades: GradeDTO[] = [];
  filteredGrades: GradeDTO[] = [];
  enrollments: EnrollmentDTO[] = [];
  students: StudentDTO[] = [];
  courses: CourseDTO[] = [];
  search = '';
  loading = false;

  constructor(
    private gradesService: GradesService,
    private enrollmentsService: EnrollmentsService,
    private studentsService: StudentsService,
    private coursesService: CoursesService
  ) {}

  ngOnInit(): void {
    this.load();
    this.loadEnrollments();
    this.loadStudents();
    this.loadCourses();
  }

  load(): void {
    this.loading = true;
    this.gradesService.getAll().subscribe({
      next: (data) => {
        this.grades = data;
        this.filteredGrades = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading grades:', error);
        this.loading = false;
      }
    });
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

  onSearch(): void {
    if (!this.search.trim()) { 
      this.filteredGrades = this.grades;
      return; 
    }
    
    const searchTerm = this.search.toLowerCase();
    this.filteredGrades = this.grades.filter(grade => {
      const enrollment = this.enrollments.find(e => e.enrollmentId === grade.enrollmentId);
      if (!enrollment) return false;
      
      const student = this.students.find(s => s.studentId === enrollment.studentId);
      const course = this.courses.find(c => c.courseId === enrollment.courseId);
      
      return (student?.studentName.toLowerCase().includes(searchTerm) ||
              course?.courseName.toLowerCase().includes(searchTerm) ||
              grade.grade.toString().includes(searchTerm));
    });
  }

  getStudentName(grade: GradeDTO): string {
    const enrollment = this.enrollments.find(e => e.enrollmentId === grade.enrollmentId);
    if (!enrollment) return 'Unknown Student';
    
    const student = this.students.find(s => s.studentId === enrollment.studentId);
    return student?.studentName || 'Unknown Student';
  }

  getCourseName(grade: GradeDTO): string {
    const enrollment = this.enrollments.find(e => e.enrollmentId === grade.enrollmentId);
    if (!enrollment) return 'Unknown Course';
    
    const course = this.courses.find(c => c.courseId === enrollment.courseId);
    return course?.courseName || 'Unknown Course';
  }

  getGradeColor(grade: number): string {
    if (grade >= 90) return 'bg-success';
    if (grade >= 80) return 'bg-info';
    if (grade >= 70) return 'bg-warning';
    if (grade >= 60) return 'bg-secondary';
    return 'bg-danger';
  }

  deleteGrade(gradeId: number | undefined): void {
    if (!gradeId) {
      console.error('Grade ID is undefined');
      return;
    }
    
    if (confirm('Are you sure you want to delete this grade?')) {
      this.loading = true;
      this.gradesService.delete(gradeId).subscribe({
        next: () => {
          // Remove from both arrays
          this.grades = this.grades.filter(g => g.gradeId !== gradeId);
          this.filteredGrades = this.filteredGrades.filter(g => g.gradeId !== gradeId);
          this.loading = false;
          alert('Grade deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting grade:', error);
          this.loading = false;
          alert('Error deleting grade. Please try again.');
        }
      });
    }
  }
}
