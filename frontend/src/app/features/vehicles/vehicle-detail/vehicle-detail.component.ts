import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-vehicle-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './vehicle-detail.component.html',
})
export class VehicleDetailComponent {
  private readonly route = inject(ActivatedRoute);
  readonly vehicleId = signal<string | null>(
    this.route.snapshot.paramMap.get('id'),
  );
}
