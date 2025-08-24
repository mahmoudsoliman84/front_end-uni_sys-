import { Component, OnInit } from '@angular/core';
import { ProfessorsService } from '../../../services/professors.service';
import { ProfessorDTO } from '../../../models/professor.model';

@Component({
  selector: 'app-professors-list',
  templateUrl: './professors-list.component.html',
  styleUrls: ['./professors-list.component.scss']
})
export class ProfessorsListComponent implements OnInit {
  professors: ProfessorDTO[] = [];
  filteredProfessors: ProfessorDTO[] = [];
  search = '';
  loading = false;

  constructor(private professorsService: ProfessorsService) {}

  ngOnInit(): void { 
    this.load(); 
  }

  load(): void { 
    this.loading = true;
    this.professorsService.getAll().subscribe({
      next: (data) => {
        this.professors = data;
        this.filteredProfessors = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading professors:', error);
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    if (!this.search.trim()) { 
      this.filteredProfessors = this.professors;
      return; 
    }
    
    const searchTerm = this.search.toLowerCase();
    this.filteredProfessors = this.professors.filter(professor => 
      professor.professorName.toLowerCase().includes(searchTerm)
    );
  }

  deleteProfessor(professorId: number | undefined): void {
    if (!professorId) {
      console.error('Professor ID is undefined');
      return;
    }
    
    if (confirm('Are you sure you want to delete this professor?')) {
      this.loading = true;
      this.professorsService.delete(professorId).subscribe({
        next: () => {
          // Remove from both arrays
          this.professors = this.professors.filter(p => p.professorId !== professorId);
          this.filteredProfessors = this.filteredProfessors.filter(p => p.professorId !== professorId);
          this.loading = false;
          alert('Professor deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting professor:', error);
          this.loading = false;
          alert('Error deleting professor. Please try again.');
        }
      });
    }
  }
}


