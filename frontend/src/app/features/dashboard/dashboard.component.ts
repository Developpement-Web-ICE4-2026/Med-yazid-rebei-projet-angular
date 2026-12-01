import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TripService } from '../../core/services/trip.service';
import { FuelBadgeComponent } from '../../shared/components/fuel-badge/fuel-badge.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { Co2FormatPipe } from '../../shared/pipes/co2-format.pipe';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    RouterLink,
    DatePipe,
    DecimalPipe,
    StatCardComponent,
    FuelBadgeComponent,
    Co2FormatPipe,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  readonly tripService = inject(TripService);

  readonly recentTrips = computed(() => this.tripService.trips().slice(0, 5));

  ngOnInit(): void {
    this.tripService.loadSummary();
    this.tripService.loadTrips();
  }
}
