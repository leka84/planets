import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'distance',
  standalone: true
})
export class DistancePipe implements PipeTransform {
  transform(value: number, unit: 'km' | 'au' = 'km', precision: number = 2): string {
    if (value === null || value === undefined) {
      return '';
    }

    let result: number;
    let unitLabel: string;

    switch (unit) {
      case 'au':
        // Convert million km to AU (1 AU = 149.6 million km)
        result = value / 149.6;
        unitLabel = 'AU';
        break;
      case 'km':
      default:
        result = value;
        unitLabel = 'million km';
        break;
    }

    return `${result.toFixed(precision)} ${unitLabel}`;
  }
}
