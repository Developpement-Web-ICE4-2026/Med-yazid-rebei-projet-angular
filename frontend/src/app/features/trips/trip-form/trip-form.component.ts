import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-trip-form',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './trip-form.component.html',
})
export class TripFormComponent {
  private readonly route = inject(ActivatedRoute);
  readonly tripId = signal<string | null>(
    this.route.snapshot.paramMap.get('id'),
  );
}
