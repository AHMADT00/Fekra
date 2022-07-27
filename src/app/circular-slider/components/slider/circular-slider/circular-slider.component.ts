import {
  Component,
  Input,
  Output,
  EventEmitter,
  AfterViewInit,
} from '@angular/core';

import { Circle } from '../../../models/circle';

@Component({
  selector: 'circular-slider',
  templateUrl: './circular-slider.component.html',
  styleUrls: ['./circular-slider.component.css'],
})
export class CircularSliderComponent {
  private _angle: number = 0;
  timeout = 0;
  rotate = 15;
  done = true;
  nextindex = 0;
  images = [
    { path: 'assets/images/slide 1.png' },
    { path: 'assets/images/slide 2.png' },
    { path: 'assets/images/slide 3.png' },
  ];

  constructor() {}
  check(index: number) {
    this.nextindex = index;
    if (this.done == true) {
      this.done = false;
      this.loop(index);
    }
  }
  loop(index: number) {
    if (this.angle < index * this.rotate) {
      setTimeout(() => {
        this.angle = this.angle + 1;
        this.loop(index);
      }, 20);
    } else if (this.angle > index * this.rotate) {
      setTimeout(() => {
        this.angle = this.angle - 1;
        this.loop(index);
      }, 20);
    } else {
      setTimeout(() => {
        this.timeout = 0;
        this.done = true;
        if (index != this.nextindex) {
          this.loop(this.nextindex);
        }
      }, 1000);
    }
  }
  @Input()
  diameter: number = 0;

  @Input()
  get angle() {
    return this._angle;
  }
  set angle(deg: number) {
    this._angle = deg || 0;
    this.angleChange.emit(this._angle);
  }
  @Output()
  angleChange = new EventEmitter<number>();
}
