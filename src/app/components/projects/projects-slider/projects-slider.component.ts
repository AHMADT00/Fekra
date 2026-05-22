import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-projects-slider',
  templateUrl: './projects-slider.component.html',
  styleUrls: ['./projects-slider.component.css'],
})
export class ProjectsSliderComponent implements OnInit {
  background: string = '';
  projects = [
    {
      id: 1,
      name: "competitor's name",
      img_path: 'assets/images/competitor_1.png',
      country: 'syria',
      country_flag: 'assets/images/Syria.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
      color: '#069feb',
    },
    {
      id: 2,
      name: "competitor's name",
      img_path: 'assets/images/competitor_2.png',
      country: 'egypt',
      country_flag: 'assets/images/Egypt.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
      color: '#ecac48',
    },
    {
      id: 3,
      name: "competitor's name",
      img_path: 'assets/images/competitor_3.png',
      country: 'uae',
      country_flag: 'assets/images/United_Arab_Emirates.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
      color: '#ff5949',
    },
    {
      id: 4,
      name: "competitor's name",
      img_path: 'assets/images/competitor_4.png',
      country: 'saudia arabia',
      country_flag: 'assets/images/Saudi_Arabia.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
      color: '#01cd88',
    },
    {
      id: 5,
      name: "competitor's name",
      img_path: 'assets/images/competitor_5.png',
      country: 'lebanon',
      country_flag: 'assets/images/Lebanon.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
      color: '#763cc2',
    },
    {
      id: 6,
      name: "competitor's name",
      img_path: 'assets/images/competitor_1.png',
      country: 'syria',
      country_flag: 'assets/images/Syria.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
      color: '#069feb',
    },
    {
      id: 7,
      name: "competitor's name",
      img_path: 'assets/images/competitor_2.png',
      country: 'egypt',
      country_flag: 'assets/images/Egypt.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
      color: '#ecac48',
    },
    {
      id: 8,
      name: "competitor's name",
      img_path: 'assets/images/competitor_3.png',
      country: 'uae',
      country_flag: 'assets/images/United_Arab_Emirates.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
      color: '#ff5949',
    },
    {
      id: 9,
      name: "competitor's name",
      img_path: 'assets/images/competitor_4.png',
      country: 'saudia arabia',
      country_flag: 'assets/images/Saudi_Arabia.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
      color: '#01cd88',
    },
    {
      id: 10,
      name: "competitor's name",
      img_path: 'assets/images/competitor_5.png',
      country: 'lebanon',
      country_flag: 'assets/images/Lebanon.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
      color: '#763cc2',
    },
  ];
  responsiveOptions;

  constructor(private router: Router) {
    this.responsiveOptions = [
      {
        breakpoint: '1024px',
        numVisible: 5,
        numScroll: 1,
      },
      {
        breakpoint: '768px',
        numVisible: 4,
        numScroll: 1,
      },
      {
        breakpoint: '560px',
        numVisible: 3,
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
  showProjectInfo(id: number) {
    this.router.navigateByUrl('projects/' + id);
  }
}
