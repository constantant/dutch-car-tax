import {InjectionToken} from '@angular/core';

export const FUEL_TYPES = new InjectionToken<string[]>('FUEL_TYPES', {
  providedIn: 'root',
  factory: () => [
    // 'Electric',
    'Benzine',
    'Diesel',
    'LPG3',
    'LPG'
  ]
});
