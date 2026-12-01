import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'co2Format',
  standalone: true,
})
export class Co2FormatPipe implements PipeTransform {
  transform(value: number | null | undefined, decimals = 2): string {
    if (value === null || value === undefined || Number.isNaN(Number(value))) {
      return '0.00 kg CO₂ eq';
    }

    const numericValue = Number(value);
    return `${numericValue.toFixed(decimals)} kg CO₂ eq`;
  }
}
