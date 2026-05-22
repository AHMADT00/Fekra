import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-judges',
  templateUrl: './judges.component.html',
  styleUrls: ['./judges.component.css'],
})
export class JudgesComponent implements OnInit {
  judges = [
    {
      id: 1,
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      id: 2,
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      id: 3,
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      id: 4,
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      id: 5,
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      id: 6,
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      id: 7,
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      id: 8,
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      id: 9,
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
    {
      id: 10,
      name: "judge's name",
      img_path: 'assets/images/jury.png',
      descrption:
        ' Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor.',
    },
  ];
  constructor(private router: Router) {}

  ngOnInit(): void {}
  showJurieInfo(id: number) {
    this.router.navigateByUrl('jury/' + id);
  }
}
