import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CreateTripPayload } from '../../../core/models/trip.model';
import { CarbonCalculatorService } from '../../../core/services/carbon-calculator.service';
import { TripService } from '../../../core/services/trip.service';
import { VehicleService } from '../../../core/services/vehicle.service';
import { Co2FormatPipe } from '../../../shared/pipes/co2-format.pipe';
import { coherentTripDatesValidator } from '../../../shared/validators/trip-date.validator';

@Component({
  selector: 'app-trip-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, Co2FormatPipe],
  templateUrl: './trip-form.component.html',
  styleUrl: './trip-form.component.css',
})
export class TripFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly tripService = inject(TripService);
  readonly vehicleService = inject(VehicleService);
  private readonly carbonCalculator = inject(CarbonCalculatorService);

  readonly tripId = signal<number | null>(null);
  readonly submitting = signal<boolean>(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    vehicleId: [0, [Validators.required, Validators.min(1)]],
    driverName: ['', [Validators.required, Validators.maxLength(100)]],
    departureLocation: ['', [Validators.required, Validators.maxLength(150)]],
    destinationLocation: ['', [Validators.required, Validators.maxLength(150)]],
    distanceKm: [50, [Validators.required, Validators.min(0.1), Validators.max(20000)]],
    tripDate: [
      new Date().toISOString().slice(0, 10),
      [Validators.required, coherentTripDatesValidator()],
    ],
    purpose: ['', [Validators.required, Validators.maxLength(200)]],
  });

  private readonly formValues = toSignal(this.form.valueChanges, {
    initialValue: this.form.getRawValue(),
  });

  readonly selectedVehicle = computed(() => {
    const vehicleId = Number(this.formValues().vehicleId);
    return this.vehicleService.vehicles().find((v) => v.id === vehicleId) ?? null;
  });

  readonly estimatedEmissionKg = computed(() => {
    const vehicle = this.selectedVehicle();
    const distance = Number(this.formValues().distanceKm ?? 0);
    if (!vehicle || distance <= 0) {
      return 0;
    }
    return this.carbonCalculator.calculateEmissionKg(distance, vehicle.fuelType);
  });

  readonly estimatedSavingsKg = computed(() => {
    const vehicle = this.selectedVehicle();
    const distance = Number(this.formValues().distanceKm ?? 0);
    if (!vehicle || distance <= 0) {
      return 0;
    }
    return this.carbonCalculator.calculateDieselSavingsKg(distance, vehicle.fuelType);
  });

  ngOnInit(): void {
    this.vehicleService.loadVehicles();

    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      return;
    }

    const parsedId = Number(idParam);
    if (Number.isNaN(parsedId)) {
      this.errorMessage.set('Identifiant de trajet invalide.');
      return;
    }

    this.tripId.set(parsedId);
    this.tripService.getTripById(parsedId).subscribe({
      next: (trip) => {
        this.form.patchValue({
          vehicleId: trip.vehicleId,
          driverName: trip.driverName,
          departureLocation: trip.departureLocation,
          destinationLocation: trip.destinationLocation,
          distanceKm: trip.distanceKm,
          tripDate: trip.tripDate.slice(0, 10),
          purpose: trip.purpose,
        });
      },
      error: (err) => {
        this.errorMessage.set(
          err?.error?.message || 'Impossible de charger les données du trajet.',
        );
      },
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set(null);

    const raw = this.form.getRawValue();
    const payload: CreateTripPayload = {
      vehicleId: Number(raw.vehicleId),
      driverName: raw.driverName,
      departureLocation: raw.departureLocation,
      destinationLocation: raw.destinationLocation,
      distanceKm: Number(raw.distanceKm),
      tripDate: new Date(raw.tripDate).toISOString(),
      purpose: raw.purpose,
    };

    const editId = this.tripId();
    const request$ = editId
      ? this.tripService.updateTrip(editId, payload)
      : this.tripService.createTrip(payload);

    request$.subscribe({
      next: () => {
        this.submitting.set(false);
        this.router.navigate(['/trips']);
      },
      error: (err) => {
        this.submitting.set(false);
        this.errorMessage.set(
          err?.error?.message ||
            'Erreur lors de l’enregistrement (connexion requise).',
        );
      },
    });
  }
}
