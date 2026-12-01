import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { StatsSummary } from '../models/stats.model';
import { CreateTripPayload, Trip, UpdateTripPayload } from '../models/trip.model';

@Injectable({
  providedIn: 'root',
})
export class TripService {
  private readonly http = inject(HttpClient);
  private readonly tripsUrl = `${environment.apiUrl}/trips`;
  private readonly statsUrl = `${environment.apiUrl}/stats/summary`;

  private readonly tripsState = signal<Trip[]>([]);
  private readonly summaryState = signal<StatsSummary | null>(null);
  private readonly loadingState = signal<boolean>(false);
  private readonly errorState = signal<string | null>(null);
  private readonly searchFilterState = signal<string>('');

  readonly trips = this.tripsState.asReadonly();
  readonly summary = this.summaryState.asReadonly();
  readonly loading = this.loadingState.asReadonly();
  readonly error = this.errorState.asReadonly();
  readonly searchFilter = this.searchFilterState.asReadonly();

  readonly filteredTrips = computed(() => {
    const query = this.searchFilterState().trim().toLowerCase();
    if (!query) {
      return this.tripsState();
    }

    return this.tripsState().filter((trip) => {
      const driver = trip.driverName.toLowerCase();
      const departure = trip.departureLocation.toLowerCase();
      const destination = trip.destinationLocation.toLowerCase();
      const purpose = trip.purpose.toLowerCase();
      return (
        driver.includes(query) ||
        departure.includes(query) ||
        destination.includes(query) ||
        purpose.includes(query)
      );
    });
  });

  readonly totalDistanceKm = computed(() =>
    Math.round(
      this.filteredTrips().reduce((sum, trip) => sum + Number(trip.distanceKm), 0) * 100,
    ) / 100,
  );

  readonly totalCarbonKg = computed(() =>
    Math.round(
      this.filteredTrips().reduce((sum, trip) => sum + Number(trip.carbonEmissionKg), 0) *
        100,
    ) / 100,
  );

  setSearchFilter(value: string): void {
    this.searchFilterState.set(value);
  }

  loadTrips(): void {
    this.loadingState.set(true);
    this.errorState.set(null);

    this.http.get<Trip[]>(this.tripsUrl).subscribe({
      next: (trips) => {
        this.tripsState.set(trips);
        this.loadingState.set(false);
      },
      error: (err) => {
        this.errorState.set(
          err?.error?.message || 'Impossible de charger les trajets.',
        );
        this.loadingState.set(false);
      },
    });
  }

  loadSummary(): void {
    this.http.get<StatsSummary>(this.statsUrl).subscribe({
      next: (summary) => {
        this.summaryState.set(summary);
      },
      error: (err) => {
        this.errorState.set(
          err?.error?.message || 'Impossible de charger les statistiques RSE.',
        );
      },
    });
  }

  getTripById(id: number): Observable<Trip> {
    return this.http.get<Trip>(`${this.tripsUrl}/${id}`);
  }

  createTrip(payload: CreateTripPayload): Observable<Trip> {
    return this.http.post<Trip>(this.tripsUrl, payload).pipe(
      tap((created) => {
        this.tripsState.update((list) => [created, ...list]);
      }),
    );
  }

  updateTrip(id: number, payload: UpdateTripPayload): Observable<Trip> {
    return this.http.put<Trip>(`${this.tripsUrl}/${id}`, payload).pipe(
      tap((updated) => {
        this.tripsState.update((list) =>
          list.map((item) => (item.id === id ? updated : item)),
        );
      }),
    );
  }

  deleteTrip(id: number): Observable<{ message: string; deletedId: number }> {
    return this.http
      .delete<{ message: string; deletedId: number }>(`${this.tripsUrl}/${id}`)
      .pipe(
        tap(() => {
          this.tripsState.update((list) => list.filter((item) => item.id !== id));
        }),
      );
  }
}
