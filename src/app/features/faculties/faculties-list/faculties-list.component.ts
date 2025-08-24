import { Component, OnInit } from '@angular/core';
import { FacultiesService } from '../../../services/faculties.service';
import { FacultyDTO } from '../../../models/faculty.model';

@Component({
  selector: 'app-faculties-list',
  templateUrl: './faculties-list.component.html',
  styleUrls: ['./faculties-list.component.scss']
})
export class FacultiesListComponent implements OnInit {
  faculties: FacultyDTO[] = [];
  filteredFaculties: FacultyDTO[] = [];
  search = '';
  loading = false;

  constructor(private facultiesService: FacultiesService) {}

  ngOnInit(): void { 
    this.load(); 
  }

  load(): void { 
    this.loading = true;
    this.facultiesService.getAll().subscribe({
      next: (data) => {
        this.faculties = data;
        this.filteredFaculties = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading faculties:', error);
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    if (!this.search.trim()) { 
      this.filteredFaculties = this.faculties;
      return; 
    }
    
    const searchTerm = this.search.toLowerCase();
    this.filteredFaculties = this.faculties.filter(faculty => 
      faculty.facultyName.toLowerCase().includes(searchTerm)
    );
  }

  deleteFaculty(facultyId: number | undefined): void {
    if (!facultyId) {
      console.error('Faculty ID is undefined');
      return;
    }
    
    if (confirm('Are you sure you want to delete this faculty?')) {
      this.loading = true;
      this.facultiesService.delete(facultyId).subscribe({
        next: () => {
          // Remove from both arrays
          this.faculties = this.faculties.filter(f => f.facultyId !== facultyId);
          this.filteredFaculties = this.filteredFaculties.filter(f => f.facultyId !== facultyId);
          this.loading = false;
          alert('Faculty deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting faculty:', error);
          this.loading = false;
          alert('Error deleting faculty. Please try again.');
        }
      });
    }
  }
}


