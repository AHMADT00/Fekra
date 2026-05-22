import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AfterViewInit, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home-slider',
  templateUrl: './home-slider.component.html',
  styleUrls: ['./home-slider.component.css'],
})
export class HomeSliderComponent implements OnInit, AfterViewInit {
  background: string = '';
  constructor() {}
  ngAfterViewInit(): void {}
  ngOnInit(): void {
    this.background = (
      document.querySelector(':root') as HTMLElement
    ).style.getPropertyValue('--color-bg');
    if (this.background == 'black') {
      (document.querySelector('.textsection') as HTMLElement).style.setProperty(
        'color',
        'white'
      );
    } else {
      (document.querySelector('.textsection') as HTMLElement).style.setProperty(
        'color',
        '#707070'
      );
    }
  }
}
