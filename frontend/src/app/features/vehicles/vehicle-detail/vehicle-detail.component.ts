import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Trip } from '../../../core/models/trip.model';
import { Vehicle } from '../../../core/models/vehicle.model';
import { AuthService } from '../../../core/services/auth.service';
import { VehicleService } from '../../../core/services/vehicle.service';
import { FuelBadgeComponent } from '../../../shared/components/fuel-badge/fuel-badge.component';
import { Co2FormatPipe } from '../../../shared/pipes/co2-format.pipe';

@Component({
  selector: 'app-vehicle-detail',
  standalone: true,
  imports: [RouterLink, DatePipe, DecimalPipe, FuelBadgeComponent, Co2FormatPipe],
  templateUrl: './vehicle-detail.component.html',
  styleUrl: './vehicle-detail.component.css',
})
export class VehicleDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly vehicleService = inject(VehicleService);
  readonly authService = inject(AuthService);

  readonly vehicle = signal<Vehicle | null>(null);
  readonly trips = signal<Trip[]>([]);
  readonly loading = signal<boolean>(true);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    const idParam = Number(this.route.snapshot.paramMap.get('id'));

    if (!idParam || Number.isNaN(idParam)) {
      this.error.set('Identifiant de véhicule invalide.');
      this.loading.set(false);
      return;
    }

    forkJoin({
      vehicle: this.vehicleService.getVehicleById(idParam),
      trips: this.vehicleService.getVehicleTrips(idParam),
    }).subscribe({
      next: ({ vehicle, trips }) => {
        this.vehicle.set(vehicle);
        this.trips.set(trips);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(
          err?.error?.message || 'Impossible de charger les informations du véhicule.',
        );
        this.loading.set(false);
      },
    });
  }
}
