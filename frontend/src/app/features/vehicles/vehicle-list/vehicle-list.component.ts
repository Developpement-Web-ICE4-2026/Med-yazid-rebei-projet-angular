import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-vehicle-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './vehicle-list.component.html',
})
export class VehicleListComponent {}
