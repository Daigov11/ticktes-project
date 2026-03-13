import { Incident } from '../../incidents/models/incident.model';

export interface DashboardWorkloadItem {
  name: string;
  tickets: number;
  percent: number;
}

export interface DashboardStatusItem {
  label: string;
  total: number;
  tone: 'primary' | 'warning' | 'success' | 'neutral';
}

export interface DashboardSummary {
  totalIncidents: number;
  openIncidents: number;
  inProgressIncidents: number;
  resolvedIncidents: number;
  closedIncidents: number;
  criticalIncidents: number;
  resolutionRate: number;
  criticalRate: number;
  recentIncidents: Incident[];
  workload: DashboardWorkloadItem[];
  statusBreakdown: DashboardStatusItem[];
}