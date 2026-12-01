import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function coherentTripDatesValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const rawValue = control.value;
    if (!rawValue) {
      return null;
    }

    const parsedDate = new Date(rawValue);
    if (Number.isNaN(parsedDate.getTime())) {
      return { invalidTripDate: true };
    }

    const minAllowedDate = new Date('2000-01-01T00:00:00Z').getTime();
    if (parsedDate.getTime() < minAllowedDate) {
      return { incoherentTripDate: true };
    }

    if (parsedDate.getTime() > Date.now() + 60_000) {
      return { futureTripDate: true };
    }

    return null;
  };
}
