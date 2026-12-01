import { Component, Input } from '@angular/core';

export type StatCardVariant = 'default' | 'eco' | 'warning';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.css',
})
export class StatCardComponent {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) value!: string;
  @Input() hint = '';
  @Input() variant: StatCardVariant = 'default';

  get cardClass(): string {
    return `card stat-card stat-${this.variant}`;
  }
}
