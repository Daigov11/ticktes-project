export interface Incident {
  id: number;
  code: string;
  title: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  assignedTo: string;
  reportedBy: string;
  asset: string;
  createdAt: string;
}