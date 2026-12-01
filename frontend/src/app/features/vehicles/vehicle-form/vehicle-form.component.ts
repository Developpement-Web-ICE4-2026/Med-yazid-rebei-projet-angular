import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-vehicle-form',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './vehicle-form.component.html',
})
export class VehicleFormComponent {
  private readonly route = inject(ActivatedRoute);
  readonly vehicleId = signal<string | null>(
    this.route.snapshot.paramMap.get('id'),
  );
}
