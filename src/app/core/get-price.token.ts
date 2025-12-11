import {inject, InjectionToken} from '@angular/core';

import {FUEL_TYPES} from './fuel-types.token';
import {PRICE_GRID} from './price-grid.token';

export const GET_PRICE_FN = new InjectionToken<any>('GET_PRICE_FN', {
  providedIn: 'root',
  factory: () => (provinceKey: string, fuelType: string, volume: number) => {
    const fuelTypes = inject(FUEL_TYPES);
    const priceGrid = inject(PRICE_GRID);

    const provinceGrid = priceGrid[provinceKey];
    const fuelIndex = fuelTypes.indexOf(fuelType) + 1;

    if (volume < 551) {
      const [first] = provinceGrid;
      return first.split('#')[fuelIndex];
    }

    const index = Math.floor(volume / 100 - 4);
    const [weight] = provinceGrid[index].split('#');

    if (volume < parseInt(weight, 10)) {
      return provinceGrid[index - 1].split('#')[fuelIndex];
    }

    return provinceGrid[index].split('#')[fuelIndex];
  }
});
