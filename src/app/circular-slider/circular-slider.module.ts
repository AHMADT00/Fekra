import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CircularSliderComponent } from './circular-slider/circular-slider.component';
import { CarouselModule } from 'primeng/carousel';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    CarouselModule,
    ButtonModule,
    ToastModule,
  ],
  declarations: [CircularSliderComponent],
  exports: [CircularSliderComponent],
})
export class CircularSliderModule {}
