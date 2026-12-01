import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import {
  CarbonCalculatorService,
  EmissionSeverity,
} from '../../../core/services/carbon-calculator.service';
import { TripService } from '../../../core/services/trip.service';
import { FuelBadgeComponent } from '../../../shared/components/fuel-badge/fuel-badge.component';
import { Co2FormatPipe } from '../../../shared/pipes/co2-format.pipe';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [RouterLink, DatePipe, DecimalPipe, Co2FormatPipe, FuelBadgeComponent],
  templateUrl: './trip-list.component.html',
  styleUrl: './trip-list.component.css',
})
export class TripListComponent implements OnInit {
  readonly tripService = inject(TripService);
  readonly authService = inject(AuthService);
  private readonly carbonCalculator = inject(CarbonCalculatorService);

  readonly actionError = signal<string | null>(null);

  ngOnInit(): void {
    this.tripService.loadTrips();
  }

  onSearchChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.tripService.setSearchFilter(value);
  }

  getSeverityClass(carbonEmissionKg: number): string {
    const level: EmissionSeverity =
      this.carbonCalculator.getSeverityLevel(carbonEmissionKg);
    return `co2-badge co2-${level}`;
  }

  onDelete(tripId: number): void {
    this.actionError.set(null);

    if (!confirm('Voulez-vous vraiment supprimer ce trajet ?')) {
      return;
    }

    this.tripService.deleteTrip(tripId).subscribe({
      error: (err) => {
        this.actionError.set(
          err?.error?.message ||
            'Suppression impossible (connexion avec rôle MANAGER requise).',
        );
      },
    });
  }
}
