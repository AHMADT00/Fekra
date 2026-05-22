import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
})
export class ProjectsComponent implements OnInit {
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
  constructor(private router: Router) {}

  ngOnInit(): void {}
  showProjectInfo(id: number) {
    this.router.navigateByUrl('projects/' + id);
  }
}
