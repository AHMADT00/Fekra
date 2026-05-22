import { Component, Input } from '@angular/core';

@Component({
  selector: 'circular-slider',
  templateUrl: './circular-slider.component.html',
  styleUrls: ['./circular-slider.component.css'],
})
export class CircularSliderComponent {
  rotate = 15;
  diameter = 25.9;
  images = [
    { path: 'assets/images/slide 1.png' },
    { path: 'assets/images/slide 2.png' },
    { path: 'assets/images/slide 3.png' },
  ]
  newrotate = 0;
  constructor() {}
  check(index: number) {
    this.newrotate = index * this.rotate;
  }
}
