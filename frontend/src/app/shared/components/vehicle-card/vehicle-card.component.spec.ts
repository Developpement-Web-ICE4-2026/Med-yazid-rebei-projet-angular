import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Vehicle } from '../../../core/models/vehicle.model';
import { VehicleCardComponent } from './vehicle-card.component';

describe('VehicleCardComponent', () => {
  let fixture: ComponentFixture<VehicleCardComponent>;
  let component: VehicleCardComponent;

  const sampleVehicle: Vehicle = {
    id: 7,
    registrationNumber: 'TN-777-ECO',
    brand: 'Tesla',
    model: 'Model 3',
    fuelType: 'ELECTRIC',
    manufacturingYear: 2024,
    status: 'AVAILABLE',
    createdAt: '2026-11-20T08:00:00.000Z',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleCardComponent);
    component = fixture.componentInstance;
    component.vehicle = sampleVehicle;
    fixture.detectChanges();
  });

  it('should display vehicle brand, model, and registration number', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Tesla Model 3');
    expect(element.textContent).toContain('TN-777-ECO');
    expect(element.textContent).toContain('Électrique');
    expect(element.textContent).toContain('Disponible');
  });

  it('should emit viewDetails with the vehicle id when clicking Voir trajets', () => {
    const spy = vi.spyOn(component.viewDetails, 'emit');
    const viewButton = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    viewButton.click();

    expect(spy).toHaveBeenCalledWith(7);
  });

  it('should show edit and delete buttons when canManage is true', () => {
    component.canManage = true;
    fixture.detectChanges();

    const buttons = Array.from(
      fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>,
    );
    const labels = buttons.map((button) => button.textContent?.trim());

    expect(labels).toContain('Modifier');
    expect(labels).toContain('Supprimer');
  });

  it('should hide edit and delete buttons when canManage is false', () => {
    fixture = TestBed.createComponent(VehicleCardComponent);
    component = fixture.componentInstance;
    component.vehicle = sampleVehicle;
    component.canManage = false;
    fixture.detectChanges();

    const buttons = Array.from(
      fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>,
    );
    const labels = buttons.map((button) => button.textContent?.trim());

    expect(labels).toEqual(['Voir trajets']);
  });
});
