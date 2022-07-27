import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
})
export class FooterComponent implements OnInit {
  img_src = '';
  constructor() {}

  ngOnInit(): void {
    let color = (
      document.querySelector(':root') as HTMLElement
    ).style.getPropertyValue('--color-bg');
    if (color == '#f8f8f8') {
      this.img_src = 'assets/images/designed by digidia BLACK.png';
    } else {
      this.img_src = 'assets/images/DESIGNED BY DIGIDIA.png';
    }
  }
}
