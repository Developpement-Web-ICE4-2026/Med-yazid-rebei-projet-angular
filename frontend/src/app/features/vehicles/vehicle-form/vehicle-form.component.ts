import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  CreateVehiclePayload,
  FuelType,
  VehicleStatus,
} from '../../../core/models/vehicle.model';
import { VehicleService } from '../../../core/services/vehicle.service';

@Component({
  selector: 'app-vehicle-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './vehicle-form.component.html',
  styleUrl: './vehicle-form.component.css',
})
export class VehicleFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly vehicleService = inject(VehicleService);

  readonly vehicleId = signal<number | null>(null);
  readonly submitting = signal<boolean>(false);
  readonly errorMessage = signal<string | null>(null);

  readonly fuelTypes: { value: FuelType; label: string }[] = [
    { value: 'ELECTRIC', label: 'Électrique' },
    { value: 'HYBRID', label: 'Hybride' },
    { value: 'GASOLINE', label: 'Essence' },
    { value: 'DIESEL', label: 'Diesel' },
  ];

  readonly statuses: { value: VehicleStatus; label: string }[] = [
    { value: 'AVAILABLE', label: 'Disponible' },
    { value: 'IN_USE', label: 'En mission' },
    { value: 'MAINTENANCE', label: 'Maintenance' },
  ];

  readonly form = this.fb.nonNullable.group({
    registrationNumber: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(30)]],
    brand: ['', [Validators.required, Validators.maxLength(80)]],
    model: ['', [Validators.required, Validators.maxLength(80)]],
    fuelType: ['ELECTRIC' as FuelType, [Validators.required]],
    manufacturingYear: [
      new Date().getFullYear(),
      [Validators.required, Validators.min(1990), Validators.max(2030)],
    ],
    status: ['AVAILABLE' as VehicleStatus, [Validators.required]],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      return;
    }

    const parsedId = Number(idParam);
    if (Number.isNaN(parsedId)) {
      this.errorMessage.set('Identifiant de véhicule invalide.');
      return;
    }

    this.vehicleId.set(parsedId);
    this.vehicleService.getVehicleById(parsedId).subscribe({
      next: (vehicle) => {
        this.form.patchValue({
          registrationNumber: vehicle.registrationNumber,
          brand: vehicle.brand,
          model: vehicle.model,
          fuelType: vehicle.fuelType,
          manufacturingYear: vehicle.manufacturingYear,
          status: vehicle.status,
        });
      },
      error: (err) => {
        this.errorMessage.set(
          err?.error?.message || 'Impossible de charger le véhicule à modifier.',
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

    const payload: CreateVehiclePayload = this.form.getRawValue();
    const editId = this.vehicleId();

    const request$ = editId
      ? this.vehicleService.updateVehicle(editId, payload)
      : this.vehicleService.createVehicle(payload);

    request$.subscribe({
      next: () => {
        this.submitting.set(false);
        this.router.navigate(['/vehicles']);
      },
      error: (err) => {
        this.submitting.set(false);
        this.errorMessage.set(
          err?.error?.message ||
            'Erreur lors de l’enregistrement (connexion MANAGER requise).',
        );
      },
    });
  }
}
