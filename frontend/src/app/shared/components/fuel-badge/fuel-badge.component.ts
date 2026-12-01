import { Component, Input } from '@angular/core';
import { FuelType } from '../../../core/models/vehicle.model';

@Component({
  selector: 'app-fuel-badge',
  standalone: true,
  templateUrl: './fuel-badge.component.html',
  styleUrl: './fuel-badge.component.css',
})
export class FuelBadgeComponent {
  @Input({ required: true }) fuelType!: FuelType;

  get label(): string {
    const labels: Record<FuelType, string> = {
      ELECTRIC: 'Électrique',
      HYBRID: 'Hybride',
      GASOLINE: 'Essence',
      DIESEL: 'Diesel',
    };
    return labels[this.fuelType] ?? this.fuelType;
  }

  get cssClass(): string {
    return `fuel-badge fuel-${this.fuelType.toLowerCase()}`;
  }
}
