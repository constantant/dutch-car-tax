import {InjectionToken} from '@angular/core';

export const SETTINGS = new InjectionToken<{
  minWeight: number;
  maxWeight: number;
  weightStep: number,
  defaultWeight: number;
  motorcycleWeight: number;
  lightTruckWeight: number;
  heavyTruckWeight: number;
}>('SETTINGS', {
  providedIn: 'root',
  factory: () => ({
    minWeight: 1,
    maxWeight: 1551,
    weightStep: 50,
    defaultWeight: 1551,
    motorcycleWeight: 701,
    lightTruckWeight: 3500,
    heavyTruckWeight: 4500,
  })
});
