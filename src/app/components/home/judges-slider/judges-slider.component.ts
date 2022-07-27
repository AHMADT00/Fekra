import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-judges-slider',
  templateUrl: './judges-slider.component.html',
  styleUrls: ['./judges-slider.component.css'],
})
export class JudgesSliderComponent implements OnInit {
  background: string = '';
  judges = [
    {
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
  ];

  responsiveOptions;

  constructor() {
    this.responsiveOptions = [
      {
        breakpoint: '1024px',
        numVisible: 4,
        numScroll: 1,
      },
      {
        breakpoint: '768px',
        numVisible: 3,
        numScroll: 1,
      },
      {
        breakpoint: '560px',
        numVisible: 2,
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
}
