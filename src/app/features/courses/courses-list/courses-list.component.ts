import { Component, OnInit } from '@angular/core';
import { CoursesService } from '../../../services/courses.service';
import { CourseDTO } from '../../../models/course.model';

@Component({
  selector: 'app-courses-list',
  templateUrl: './courses-list.component.html',
  styleUrls: ['./courses-list.component.scss']
})
export class CoursesListComponent implements OnInit {
  courses: CourseDTO[] = [];
  filteredCourses: CourseDTO[] = [];
  search = '';
  loading = false;

  constructor(private coursesService: CoursesService) {}

  ngOnInit(): void { 
    this.load(); 
  }

  load(): void { 
    this.loading = true;
    this.coursesService.getAll().subscribe({
      next: (data) => {
        this.courses = data;
        this.filteredCourses = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading courses:', error);
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    if (!this.search.trim()) { 
      this.filteredCourses = this.courses;
      return; 
    }
    
    const searchTerm = this.search.toLowerCase();
    this.filteredCourses = this.courses.filter(course => 
      course.courseName.toLowerCase().includes(searchTerm)
    );
  }

  deleteCourse(courseId: number | undefined): void {
    if (!courseId) {
      console.error('Course ID is undefined');
      return;
    }
    
    if (confirm('Are you sure you want to delete this course?')) {
      this.loading = true;
      this.coursesService.delete(courseId).subscribe({
        next: () => {
          // Remove from both arrays
          this.courses = this.courses.filter(c => c.courseId !== courseId);
          this.filteredCourses = this.filteredCourses.filter(c => c.courseId !== courseId);
          this.loading = false;
          alert('Course deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting course:', error);
          this.loading = false;
          alert('Error deleting course. Please try again.');
        }
      });
    }
  }
}


