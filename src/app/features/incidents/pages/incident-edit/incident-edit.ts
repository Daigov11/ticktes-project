import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  CreateIncidentPayload,
  IncidentService,
} from '../../services/incident.service';

@Component({
  selector: 'app-incident-edit',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './incident-edit.html',
  styleUrl: './incident-edit.scss',
})
export class IncidentEdit implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private incidentService = inject(IncidentService);

  incidentId = 0;
  isLoading = true;
  isSubmitting = false;
  loadError = '';
  submitError = '';

  incidentForm = this.fb.group({
    code: ['', [Validators.required, Validators.maxLength(20)]],
    title: ['', [Validators.required, Validators.maxLength(150)]],
    category: ['', [Validators.required, Validators.maxLength(50)]],
    priority: ['Medium', [Validators.required]],
    status: ['Open', [Validators.required]],
    assignedTo: ['', [Validators.required, Validators.maxLength(80)]],
    reportedBy: ['', [Validators.required, Validators.maxLength(80)]],
    asset: ['', [Validators.required, Validators.maxLength(100)]],
  });

  get code() {
    return this.incidentForm.controls.code;
  }

  get title() {
    return this.incidentForm.controls.title;
  }

  get category() {
    return this.incidentForm.controls.category;
  }

  get assignedTo() {
    return this.incidentForm.controls.assignedTo;
  }

  get reportedBy() {
    return this.incidentForm.controls.reportedBy;
  }

  get asset() {
    return this.incidentForm.controls.asset;
  }

  ngOnInit(): void {
    this.incidentId = Number(this.route.snapshot.paramMap.get('id'));

    if (!this.incidentId) {
      this.loadError = 'ID de incidencia inválido.';
      this.isLoading = false;
      return;
    }

    this.loadIncident();
  }

  loadIncident(): void {
    this.isLoading = true;
    this.loadError = '';

    this.incidentService.getIncidentById(this.incidentId).subscribe({
      next: (incident) => {
        this.incidentForm.patchValue({
          code: incident.code,
          title: incident.title,
          category: incident.category,
          priority: incident.priority,
          status: incident.status,
          assignedTo: incident.assignedTo,
          reportedBy: incident.reportedBy,
          asset: incident.asset,
        });

        this.isLoading = false;
      },
      error: () => {
        this.loadError = 'No se pudo cargar la incidencia.';
        this.isLoading = false;
      },
    });
  }

  onSubmit(): void {
    this.submitError = '';

    if (this.incidentForm.invalid) {
      this.incidentForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const payload = this.incidentForm.getRawValue() as CreateIncidentPayload;

    this.incidentService.updateIncident(this.incidentId, payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/incidents']);
      },
      error: () => {
        this.isSubmitting = false;
        this.submitError = 'No se pudo actualizar la incidencia.';
      },
    });
  }
}