import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-watch-slider',
  templateUrl: './watch-slider.component.html',
  styleUrls: ['./watch-slider.component.css'],
})
export class WatchSliderComponent implements OnInit {
  responsiveOptions;
  channels = [
    {
      id: 1,
      img_path: 'assets/images/MBC_Group.png',
    },
    {
      id: 2,
      img_path: 'assets/images/MBC_Group.png',
    },
    {
      id: 3,
      img_path: 'assets/images/MBC_Group.png',
    },
    {
      id: 4,
      img_path: 'assets/images/MBC_Group.png',
    },
    {
      id: 5,
      img_path: 'assets/images/MBC_Group.png',
    },
    {
      id: 6,
      img_path: 'assets/images/MBC_Group.png',
    },
    {
      id: 7,
      img_path: 'assets/images/MBC_Group.png',
    },
    {
      id: 8,
      img_path: 'assets/images/MBC_Group.png',
    },
    {
      id: 9,
      img_path: 'assets/images/MBC_Group.png',
    },
    {
      id: 10,
      img_path: 'assets/images/MBC_Group.png',
    },
    {
      id: 11,
      img_path: 'assets/images/MBC_Group.png',
    },
    {
      id: 12,
      img_path: 'assets/images/MBC_Group.png',
    },
  ];
  constructor(private router: Router) {
    this.responsiveOptions = [
      {
        breakpoint: '1024px',
        numVisible: 8,
        numScroll: 1,
      },
      {
        breakpoint: '768px',
        numVisible: 6,
        numScroll: 1,
      },
      {
        breakpoint: '560px',
        numVisible: 4,
        numScroll: 1,
      },
    ];
  }

  ngOnInit(): void {
    setTimeout(() => {
      document.querySelectorAll('.p-ripple')[1].innerHTML +=
        '<svg xmlns="http://www.w3.org/2000/svg" width="1.3vw" height="1.3vw"  transform="translate(1 0)" viewBox="0 0 13.34 24.457"><path id="XMLID_224_" d="M24.131,86.443,13.014,75.326a1.112,1.112,0,0,0-1.572,0L.325,86.443A1.112,1.112,0,0,0,1.9,88.015L12.228,77.684,22.559,88.015a1.112,1.112,0,0,0,1.572-1.572Z" transform="translate(88.34 0) rotate(90)" /></svg>';
      document.querySelectorAll('.p-ripple')[0].innerHTML +=
        '<svg xmlns="http://www.w3.org/2000/svg" width="1.3vw" height="1.3vw" transform="translate(-1 0) rotate(180)" viewBox="0 0 13.34 24.457"><path id="XMLID_224_" d="M24.131,86.443,13.014,75.326a1.112,1.112,0,0,0-1.572,0L.325,86.443A1.112,1.112,0,0,0,1.9,88.015L12.228,77.684,22.559,88.015a1.112,1.112,0,0,0,1.572-1.572Z" transform="translate(88.34 0) rotate(90)" /></svg>';
    }, 0);
  }
  showProjectInfo(element: any) {}
}
