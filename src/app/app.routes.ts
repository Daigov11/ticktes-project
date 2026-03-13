import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { AppShell } from './shared/layouts/app-shell/app-shell';
import { Login } from './features/auth/pages/login/login';
import { DashboardHome } from './features/dashboard/pages/dashboard-home/dashboard-home';
import { IncidentsList } from './features/incidents/pages/incidents-list/incidents-list';
import { IncidentCreate } from './features/incidents/pages/incident-create/incident-create';
import { IncidentEdit } from './features/incidents/pages/incident-edit/incident-edit';
import { AssetsList } from './features/asset-management/pages/assets-list/assets-list';
import { UsersList } from './features/users/pages/users-list/users-list';

export const routes: Routes = [
  {
    path: 'login',
    component: Login,
  },
  {
    path: '',
    component: AppShell,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardHome },
      { path: 'incidents', component: IncidentsList },
      { path: 'incidents/new', component: IncidentCreate },
      { path: 'incidents/:id/edit', component: IncidentEdit },
      { path: 'assets', component: AssetsList },
      { path: 'users', component: UsersList },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];