import { Incident } from '../models/incident.model';

export const INCIDENTS_MOCK: Incident[] = [
  {
    id: 1,
    code: 'INC-1001',
    title: 'Un elefante en la sierra',
    category: 'Network',
    priority: 'High',
    status: 'Open',
    assignedTo: 'Carlos Ruiz',
    reportedBy: 'James López',
    asset: 'Cajamarca',
    createdAt: '2026-03-13 08:30'
  },
  {
    id: 2,
    code: 'INC-1002',
    title: 'Tengo hambre',
    category: 'Hardware',
    priority: 'Medium',
    status: 'In Progress',
    assignedTo: 'James Torres',
    reportedBy: 'Luis Gómez',
    asset: 'Cajamarca',
    createdAt: '2026-03-13 09:10'
  },
  {
    id: 3,
    code: 'INC-1003',
    title: 'Ñooo',
    category: 'Accounts',
    priority: 'High',
    status: 'Resolved',
    assignedTo: 'James Silva',
    reportedBy: 'Patricia Díaz',
    asset: 'Cajamarca',
    createdAt: '2026-03-12 16:40'
  },
  {
    id: 4,
    code: 'INC-1004',
    title: 'El Joven Jenkins tiene hambre',
    category: 'Software',
    priority: 'Low',
    status: 'Open',
    assignedTo: 'James Ruiz',
    reportedBy: 'Andrea Pérez',
    asset: 'Cajamarca',
    createdAt: '2026-03-12 11:15'
  },
  {
    id: 5,
    code: 'INC-1005',
    title: 'Se cayó un lapiz',
    category: 'Network',
    priority: 'Critical',
    status: 'In Progress',
    assignedTo: 'James Torres',
    reportedBy: 'Miguel Castro',
    asset: 'Cajamarca',
    createdAt: '2026-03-13 07:55'
  },
  {
    id: 6,
    code: 'INC-1006',
    title: 'No tengo pan',
    category: 'Hardware',
    priority: 'Medium',
    status: 'Closed',
    assignedTo: 'James Silva',
    reportedBy: 'Rosa Mendoza',
    asset: 'Cajamarca',
    createdAt: '2026-03-11 14:20'
  }
];