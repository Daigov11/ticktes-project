import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IncidentService } from '../../services/incident.service';
import { Incident } from '../../models/incident.model';

@Component({
  selector: 'app-incidents-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './incidents-list.html',
  styleUrl: './incidents-list.scss',
})
export class IncidentsList implements OnInit {
  private incidentService = inject(IncidentService);

  searchTerm: string = '';
  statusFilter: string = 'All';
  priorityFilter: string = 'All';

  incidents: Incident[] = [];
  isLoading = true;
  errorMessage = '';
  deletingId: number | null = null;

  ngOnInit(): void {
    this.loadIncidents();
  }

  loadIncidents(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.incidentService.getIncidents().subscribe({
      next: (data) => {
        this.incidents = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'No se pudieron cargar las incidencias desde la API.';
        this.isLoading = false;
      },
    });
  }

  deleteIncident(incident: Incident): void {
    const confirmed = window.confirm(
      `¿Deseas eliminar la incidencia ${incident.code} - ${incident.title}?`
    );

    if (!confirmed) {
      return;
    }

    this.deletingId = incident.id;

    this.incidentService.deleteIncident(incident.id).subscribe({
      next: () => {
        this.deletingId = null;
        this.loadIncidents();
      },
      error: () => {
        this.deletingId = null;
        this.errorMessage = 'No se pudo eliminar la incidencia.';
      },
    });
  }

  get filteredIncidents(): Incident[] {
    return this.incidents.filter((incident) => {
      const search = this.searchTerm.toLowerCase();

      const matchesSearch =
        incident.code.toLowerCase().includes(search) ||
        incident.title.toLowerCase().includes(search) ||
        incident.assignedTo.toLowerCase().includes(search) ||
        incident.reportedBy.toLowerCase().includes(search);

      const matchesStatus =
        this.statusFilter === 'All' || incident.status === this.statusFilter;

      const matchesPriority =
        this.priorityFilter === 'All' || incident.priority === this.priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }

  get totalIncidents(): number {
    return this.incidents.length;
  }

  get openIncidents(): number {
    return this.incidents.filter((item) => item.status === 'Open').length;
  }

  get inProgressIncidents(): number {
    return this.incidents.filter((item) => item.status === 'In Progress').length;
  }

  get resolvedIncidents(): number {
    return this.incidents.filter(
      (item) => item.status === 'Resolved' || item.status === 'Closed'
    ).length;
  }
}