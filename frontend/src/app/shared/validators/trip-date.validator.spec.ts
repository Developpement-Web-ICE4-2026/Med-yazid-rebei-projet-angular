import { FormControl } from '@angular/forms';
import { coherentTripDatesValidator } from './trip-date.validator';

describe('coherentTripDatesValidator', () => {
  const validator = coherentTripDatesValidator();

  it('should accept a valid past or present date', () => {
    const control = new FormControl('2026-11-20');
    expect(validator(control)).toBeNull();
  });

  it('should reject a date in the future', () => {
    const futureDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    const control = new FormControl(futureDate);
    expect(validator(control)).toEqual({ futureTripDate: true });
  });

  it('should reject an unrealistically old date before 2000', () => {
    const control = new FormControl('1995-05-10');
    expect(validator(control)).toEqual({ incoherentTripDate: true });
  });

  it('should reject an unparseable date string', () => {
    const control = new FormControl('not-a-date');
    expect(validator(control)).toEqual({ invalidTripDate: true });
  });
});
