import { TestBed } from '@angular/core/testing';
import { CarbonCalculatorService } from './carbon-calculator.service';

describe('CarbonCalculatorService', () => {
  let service: CarbonCalculatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarbonCalculatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return ADEME emission factors for each fuel type', () => {
    expect(service.getEmissionFactor('ELECTRIC')).toBe(0.02);
    expect(service.getEmissionFactor('HYBRID')).toBe(0.11);
    expect(service.getEmissionFactor('GASOLINE')).toBe(0.192);
    expect(service.getEmissionFactor('DIESEL')).toBe(0.215);
  });

  it('should calculate CO2 emission accurately for 150 km', () => {
    expect(service.calculateEmissionKg(150, 'ELECTRIC')).toBe(3);
    expect(service.calculateEmissionKg(150, 'HYBRID')).toBe(16.5);
    expect(service.calculateEmissionKg(150, 'DIESEL')).toBe(32.25);
  });

  it('should return 0 when distance is zero or negative', () => {
    expect(service.calculateEmissionKg(0, 'ELECTRIC')).toBe(0);
    expect(service.calculateEmissionKg(-20, 'DIESEL')).toBe(0);
  });

  it('should compute CO2 savings compared to a diesel vehicle', () => {
    expect(service.calculateDieselSavingsKg(100, 'ELECTRIC')).toBe(19.5);
    expect(service.calculateDieselSavingsKg(100, 'DIESEL')).toBe(0);
  });

  it('should classify emission severity levels properly', () => {
    expect(service.getSeverityLevel(5)).toBe('low');
    expect(service.getSeverityLevel(20)).toBe('medium');
    expect(service.getSeverityLevel(45)).toBe('high');
  });
});
