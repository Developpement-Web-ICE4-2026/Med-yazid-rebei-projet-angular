import { Co2FormatPipe } from './co2-format.pipe';

describe('Co2FormatPipe', () => {
  const pipe = new Co2FormatPipe();

  it('should format a numeric value with default 2 decimals', () => {
    expect(pipe.transform(14.5)).toBe('14.50 kg CO₂ eq');
  });

  it('should format with a custom number of decimals', () => {
    expect(pipe.transform(3.4567, 1)).toBe('3.5 kg CO₂ eq');
  });

  it('should return fallback value for null or undefined', () => {
    expect(pipe.transform(null)).toBe('0.00 kg CO₂ eq');
    expect(pipe.transform(undefined)).toBe('0.00 kg CO₂ eq');
  });
});
