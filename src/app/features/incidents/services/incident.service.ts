import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Incident } from '../models/incident.model';

export interface CreateIncidentPayload {
  code: string;
  title: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  assignedTo: string;
  reportedBy: string;
  asset: string;
}

@Injectable({
  providedIn: 'root',
})
export class IncidentService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/incidents`;

  getIncidents(): Observable<Incident[]> {
    return this.http.get<Incident[]>(this.apiUrl);
  }

  getIncidentById(id: number): Observable<Incident> {
    return this.http.get<Incident>(`${this.apiUrl}/${id}`);
  }

  createIncident(payload: CreateIncidentPayload): Observable<Incident> {
    return this.http.post<Incident>(this.apiUrl, payload);
  }

updateIncident(id: number, payload: Partial<CreateIncidentPayload>): Observable<Incident> {
  return this.http.patch<Incident>(`${this.apiUrl}/${id}`, payload);
}

  deleteIncident(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}