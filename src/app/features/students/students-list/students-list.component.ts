import { Component, OnInit } from '@angular/core';
import { StudentsService } from '../../../services/students.service';
import { StudentDTO } from '../../../models/student.model';

@Component({
  selector: 'app-students-list',
  templateUrl: './students-list.component.html',
  styleUrls: ['./students-list.component.scss']
})
export class StudentsListComponent implements OnInit {
  students: StudentDTO[] = [];
  filteredStudents: StudentDTO[] = [];
  search = '';
  loading = false;

  constructor(private studentsService: StudentsService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.studentsService.getAll().subscribe({
      next: (data) => {
        this.students = data;
        this.filteredStudents = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading students:', error);
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    if (!this.search.trim()) { 
      this.filteredStudents = this.students;
      return; 
    }
    
    const searchTerm = this.search.toLowerCase();
    this.filteredStudents = this.students.filter(student => 
      student.studentName.toLowerCase().includes(searchTerm)
    );
  }

  deleteStudent(studentId: number | undefined): void {
    if (!studentId) {
      console.error('Student ID is undefined');
      return;
    }
    
    if (confirm('Are you sure you want to delete this student?')) {
      this.loading = true;
      this.studentsService.delete(studentId).subscribe({
        next: () => {
          // Remove from both arrays
          this.students = this.students.filter(s => s.studentId !== studentId);
          this.filteredStudents = this.filteredStudents.filter(s => s.studentId !== studentId);
          this.loading = false;
          alert('Student deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting student:', error);
          this.loading = false;
          alert('Error deleting student. Please try again.');
        }
      });
    }
  }
}


