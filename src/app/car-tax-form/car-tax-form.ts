import {Component, computed, effect, inject, signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {JsonPipe} from '@angular/common';
import {ActivatedRoute, Params, Router, RouterLink} from '@angular/router';
import {ReactiveFormsModule} from '@angular/forms';
import {Field, form} from '@angular/forms/signals';

import {MatSelectModule} from '@angular/material/select';
import {MatSliderModule} from '@angular/material/slider';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonToggleModule} from '@angular/material/button-toggle';

import {PROVINCES} from '../core/provinces.token';
import {FUEL_TYPES} from '../core/fuel-types.token';
import {GET_PRICE_FN} from '../core/get-price.token';
import {SETTINGS} from '../core/settings.token';

@Component({
  selector: 'app-car-tax-form',
  imports: [
    Field,
    JsonPipe,
    RouterLink,
    MatSelectModule,
    MatSliderModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatButtonToggleModule,
  ],
  templateUrl: './car-tax-form.html',
  styleUrl: './car-tax-form.scss',
})
export class CarTaxForm {
  private readonly router = inject(Router);
  protected readonly settings = inject(SETTINGS);
  protected readonly fuelTypes = inject(FUEL_TYPES);
  protected readonly provinces = inject(PROVINCES);
  private readonly defaultValue = {
    provinceKey: this.provinces[0].key,
    fuelType: this.fuelTypes[0],
    volume: this.settings.defaultWeight,
  } as const;
  protected readonly formModel = signal<{
    provinceKey: string;
    fuelType: string;
    volume: number;
  }>(this.defaultValue);
  protected readonly form = form(this.formModel);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly queryParams = toSignal<Params>(this.activatedRoute.queryParams);
  protected readonly getPrice = inject(GET_PRICE_FN);
  protected readonly weightRange = computed(() => {
    const {volume} = this.formModel();
    const {weightStep} = this.settings;
    return {
      from: volume,
      to: volume + weightStep
    };
  });

  constructor() {
    effect(() => {
      const queryParams = this.queryParams();
      if (queryParams) {
        this.formModel.set({
          ...this.formModel(),
          ...queryParams,
          ...(queryParams['volume'] ? {
            volume: parseInt(queryParams['volume'], 10)
          } : {})
        });
      }
    });
  }

  protected setVolume(value: string): void {

  }
}
