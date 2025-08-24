import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StatsService, Stats } from './services/stats.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  stats: Stats | null = null;

  constructor(
    private statsService: StatsService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.statsService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
      },
      error: (error) => {
        console.error('Error loading stats:', error);
      }
    });
  }

  refreshAllData(): void {
    this.loadStats();
  }

  exportData(): void {
    console.log('Export functionality to be implemented');
    // TODO: Implement export functionality
  }
}
