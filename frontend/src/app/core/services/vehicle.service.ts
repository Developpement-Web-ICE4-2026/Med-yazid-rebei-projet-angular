import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Trip } from '../models/trip.model';
import {
  CreateVehiclePayload,
  FuelType,
  UpdateVehiclePayload,
  Vehicle,
  VehicleStatus,
} from '../models/vehicle.model';

@Injectable({
  providedIn: 'root',
})
export class VehicleService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/vehicles`;
  private readonly tripsUrl = `${environment.apiUrl}/trips`;

  private readonly vehiclesState = signal<Vehicle[]>([]);
  private readonly loadingState = signal<boolean>(false);
  private readonly errorState = signal<string | null>(null);
  private readonly fuelFilterState = signal<FuelType | ''>('');
  private readonly statusFilterState = signal<VehicleStatus | ''>('');

  readonly vehicles = this.vehiclesState.asReadonly();
  readonly loading = this.loadingState.asReadonly();
  readonly error = this.errorState.asReadonly();
  readonly selectedFuelFilter = this.fuelFilterState.asReadonly();
  readonly selectedStatusFilter = this.statusFilterState.asReadonly();

  readonly filteredVehicles = computed(() => {
    const fuel = this.fuelFilterState();
    const status = this.statusFilterState();

    return this.vehiclesState().filter((vehicle) => {
      const matchesFuel = !fuel || vehicle.fuelType === fuel;
      const matchesStatus = !status || vehicle.status === status;
      return matchesFuel && matchesStatus;
    });
  });

  readonly totalCount = computed(() => this.vehiclesState().length);

  readonly availableCount = computed(
    () => this.vehiclesState().filter((v) => v.status === 'AVAILABLE').length,
  );

  readonly electricCount = computed(
    () => this.vehiclesState().filter((v) => v.fuelType === 'ELECTRIC').length,
  );

  setFuelFilter(fuelType: FuelType | ''): void {
    this.fuelFilterState.set(fuelType);
  }

  setStatusFilter(status: VehicleStatus | ''): void {
    this.statusFilterState.set(status);
  }

  resetFilters(): void {
    this.fuelFilterState.set('');
    this.statusFilterState.set('');
  }

  loadVehicles(fuelType?: FuelType | '', status?: VehicleStatus | ''): void {
    this.loadingState.set(true);
    this.errorState.set(null);

    let params = new HttpParams();
    if (fuelType) {
      params = params.set('fuelType', fuelType);
    }
    if (status) {
      params = params.set('status', status);
    }

    this.http.get<Vehicle[]>(this.apiUrl, { params }).subscribe({
      next: (vehicles) => {
        this.vehiclesState.set(vehicles);
        this.loadingState.set(false);
      },
      error: (err) => {
        this.errorState.set(
          err?.error?.message || 'Impossible de charger la liste des véhicules.',
        );
        this.loadingState.set(false);
      },
    });
  }

  getVehicleById(id: number): Observable<Vehicle> {
    return this.http.get<Vehicle>(`${this.apiUrl}/${id}`);
  }

  getVehicleTrips(vehicleId: number): Observable<Trip[]> {
    return this.http.get<Trip[]>(`${this.tripsUrl}/vehicle/${vehicleId}`);
  }

  createVehicle(payload: CreateVehiclePayload): Observable<Vehicle> {
    return this.http.post<Vehicle>(this.apiUrl, payload).pipe(
      tap((created) => {
        this.vehiclesState.update((list) => [created, ...list]);
      }),
    );
  }

  updateVehicle(id: number, payload: UpdateVehiclePayload): Observable<Vehicle> {
    return this.http.put<Vehicle>(`${this.apiUrl}/${id}`, payload).pipe(
      tap((updated) => {
        this.vehiclesState.update((list) =>
          list.map((item) => (item.id === id ? updated : item)),
        );
      }),
    );
  }

  deleteVehicle(id: number): Observable<{ message: string; deletedId: number }> {
    return this.http
      .delete<{ message: string; deletedId: number }>(`${this.apiUrl}/${id}`)
      .pipe(
        tap(() => {
          this.vehiclesState.update((list) => list.filter((item) => item.id !== id));
        }),
      );
  }
}
