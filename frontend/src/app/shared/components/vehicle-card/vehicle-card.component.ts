import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Vehicle, VehicleStatus } from '../../../core/models/vehicle.model';
import { FuelBadgeComponent } from '../fuel-badge/fuel-badge.component';

@Component({
  selector: 'app-vehicle-card',
  standalone: true,
  imports: [FuelBadgeComponent],
  templateUrl: './vehicle-card.component.html',
  styleUrl: './vehicle-card.component.css',
})
export class VehicleCardComponent {
  @Input({ required: true }) vehicle!: Vehicle;
  @Input() canManage = true;

  @Output() viewDetails = new EventEmitter<number>();
  @Output() edit = new EventEmitter<number>();
  @Output() remove = new EventEmitter<number>();

  get statusLabel(): string {
    const labels: Record<VehicleStatus, string> = {
      AVAILABLE: 'Disponible',
      IN_USE: 'En mission',
      MAINTENANCE: 'Maintenance',
    };
    return labels[this.vehicle.status] ?? this.vehicle.status;
  }

  get statusClass(): string {
    return `status-pill status-${this.vehicle.status.toLowerCase()}`;
  }

  onViewDetails(): void {
    this.viewDetails.emit(this.vehicle.id);
  }

  onEdit(): void {
    this.edit.emit(this.vehicle.id);
  }

  onRemove(): void {
    this.remove.emit(this.vehicle.id);
  }
}
