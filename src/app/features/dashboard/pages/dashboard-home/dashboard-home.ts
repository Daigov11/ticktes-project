import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../../services/dashboard.service';
import {
  DashboardStatusItem,
  DashboardSummary,
  DashboardWorkloadItem,
} from '../../models/dashboard-summary.model';
import { Incident } from '../../../incidents/models/incident.model';

interface DashboardStat {
  label: string;
  value: number;
  helper: string;
  tone: 'primary' | 'warning' | 'danger' | 'success';
}

@Component({
  selector: 'app-dashboard-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard-home.html',
  styleUrl: './dashboard-home.scss',
})
export class DashboardHome implements OnInit {
  private dashboardService = inject(DashboardService);

  isLoading = true;
  errorMessage = '';

  summary: DashboardSummary | null = null;

  ngOnInit(): void {
    this.loadSummary();
  }

  loadSummary(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.dashboardService.getSummary().subscribe({
      next: (data) => {
        this.summary = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'No se pudo cargar el dashboard desde la API.';
        this.isLoading = false;
      },
    });
  }

  get stats(): DashboardStat[] {
    return [
      {
        label: 'Total incidents',
        value: this.summary?.totalIncidents ?? 0,
        helper: 'Registered in the system',
        tone: 'primary',
      },
      {
        label: 'Open incidents',
        value: this.summary?.openIncidents ?? 0,
        helper: 'Need immediate follow-up',
        tone: 'warning',
      },
      {
        label: 'Critical incidents',
        value: this.summary?.criticalIncidents ?? 0,
        helper: 'Highest business impact',
        tone: 'danger',
      },
      {
        label: 'Resolved incidents',
        value: (this.summary?.resolvedIncidents ?? 0) + (this.summary?.closedIncidents ?? 0),
        helper: 'Completed successfully',
        tone: 'success',
      },
    ];
  }

  get recentIncidents(): Incident[] {
    return this.summary?.recentIncidents ?? [];
  }

  get workload(): DashboardWorkloadItem[] {
    return this.summary?.workload ?? [];
  }

  get statusBreakdown(): DashboardStatusItem[] {
    return this.summary?.statusBreakdown ?? [];
  }

  get resolutionRate(): number {
    return this.summary?.resolutionRate ?? 0;
  }

  get criticalRate(): number {
    return this.summary?.criticalRate ?? 0;
  }
}