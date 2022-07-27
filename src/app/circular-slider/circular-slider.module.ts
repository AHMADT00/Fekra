import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CircularSliderComponent } from './components/slider/circular-slider/circular-slider.component';
import { CircularSliderHandleDirective } from './directives/handle/circular-slider-handle.directive';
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
  declarations: [CircularSliderComponent, CircularSliderHandleDirective],
  exports: [CircularSliderComponent, CircularSliderHandleDirective],
})
export class CircularSliderModule {}
