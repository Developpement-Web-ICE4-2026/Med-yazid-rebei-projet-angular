import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './trip-list.component.html',
})
export class TripListComponent {}
