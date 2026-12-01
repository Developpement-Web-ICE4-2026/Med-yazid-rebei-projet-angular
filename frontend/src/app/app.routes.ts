import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { LoginComponent } from './features/auth/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { TripFormComponent } from './features/trips/trip-form/trip-form.component';
import { TripListComponent } from './features/trips/trip-list/trip-list.component';
import { VehicleDetailComponent } from './features/vehicles/vehicle-detail/vehicle-detail.component';
import { VehicleFormComponent } from './features/vehicles/vehicle-form/vehicle-form.component';
import { VehicleListComponent } from './features/vehicles/vehicle-list/vehicle-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, title: 'EcoTrack – Tableau de bord' },
  { path: 'vehicles', component: VehicleListComponent, title: 'EcoTrack – Flotte véhicules' },
  {
    path: 'vehicles/new',
    component: VehicleFormComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['MANAGER'] },
    title: 'EcoTrack – Nouveau véhicule',
  },
  {
    path: 'vehicles/:id/edit',
    component: VehicleFormComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['MANAGER'] },
    title: 'EcoTrack – Modifier véhicule',
  },
  { path: 'vehicles/:id', component: VehicleDetailComponent, title: 'EcoTrack – Détails véhicule' },
  { path: 'trips', component: TripListComponent, title: 'EcoTrack – Trajets CO₂' },
  {
    path: 'trips/new',
    component: TripFormComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['MANAGER', 'DRIVER'] },
    title: 'EcoTrack – Nouveau trajet',
  },
  {
    path: 'trips/:id/edit',
    component: TripFormComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['MANAGER', 'DRIVER'] },
    title: 'EcoTrack – Modifier trajet',
  },
  { path: 'login', component: LoginComponent, title: 'EcoTrack – Connexion' },
  { path: '**', redirectTo: 'dashboard' },
];
