import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  CreateIncidentPayload,
  IncidentService,
} from '../../services/incident.service';

@Component({
  selector: 'app-incident-create',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './incident-create.html',
  styleUrl: './incident-create.scss',
})
export class IncidentCreate {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private incidentService = inject(IncidentService);

  isSubmitting = false;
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

  fillDemoData(): void {
    this.incidentForm.patchValue({
      code: 'INC-1007',
      title: 'VPN connection unstable for remote employee',
      category: 'Network',
      priority: 'High',
      status: 'Open',
      assignedTo: 'Ana Torres',
      reportedBy: 'Luis Mendoza',
      asset: 'FortiClient VPN',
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

    this.incidentService.createIncident(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/incidents']);
      },
      error: () => {
        this.isSubmitting = false;
        this.submitError = 'No se pudo registrar la incidencia. Verifica la API o los datos enviados.';
      },
    });
  }
}