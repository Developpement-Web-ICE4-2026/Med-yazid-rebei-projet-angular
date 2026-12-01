import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FuelType, VehicleStatus } from '../../../core/models/vehicle.model';
import { AuthService } from '../../../core/services/auth.service';
import { VehicleService } from '../../../core/services/vehicle.service';
import { VehicleCardComponent } from '../../../shared/components/vehicle-card/vehicle-card.component';

@Component({
  selector: 'app-vehicle-list',
  standalone: true,
  imports: [RouterLink, VehicleCardComponent],
  templateUrl: './vehicle-list.component.html',
  styleUrl: './vehicle-list.component.css',
})
export class VehicleListComponent implements OnInit {
  readonly vehicleService = inject(VehicleService);
  readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly actionError = signal<string | null>(null);

  readonly fuelOptions: { value: FuelType | ''; label: string }[] = [
    { value: '', label: 'Toutes motorisations' },
    { value: 'ELECTRIC', label: 'Électrique' },
    { value: 'HYBRID', label: 'Hybride' },
    { value: 'GASOLINE', label: 'Essence' },
    { value: 'DIESEL', label: 'Diesel' },
  ];

  readonly statusOptions: { value: VehicleStatus | ''; label: string }[] = [
    { value: '', label: 'Tous statuts' },
    { value: 'AVAILABLE', label: 'Disponible' },
    { value: 'IN_USE', label: 'En mission' },
    { value: 'MAINTENANCE', label: 'Maintenance' },
  ];

  ngOnInit(): void {
    this.vehicleService.loadVehicles();
  }

  onFuelFilterChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as FuelType | '';
    this.vehicleService.setFuelFilter(value);
  }

  onStatusFilterChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as VehicleStatus | '';
    this.vehicleService.setStatusFilter(value);
  }

  onViewDetails(vehicleId: number): void {
    this.router.navigate(['/vehicles', vehicleId]);
  }

  onEdit(vehicleId: number): void {
    this.router.navigate(['/vehicles', vehicleId, 'edit']);
  }

  onRemove(vehicleId: number): void {
    this.actionError.set(null);

    if (!confirm('Voulez-vous vraiment supprimer ce véhicule ?')) {
      return;
    }

    this.vehicleService.deleteVehicle(vehicleId).subscribe({
      error: (err) => {
        this.actionError.set(
          err?.error?.message ||
            'Suppression impossible (connexion avec rôle MANAGER requise).',
        );
      },
    });
  }
}
