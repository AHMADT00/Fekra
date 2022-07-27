import { Component, Input, OnInit, AfterViewInit } from '@angular/core';
import { Section } from 'src/app/interfaces/section';
import {
  trigger,
  state,
  style,
  animate,
  transition,
  // ...
} from '@angular/animations';

@Component({
  selector: 'app-about-fekra-card',
  templateUrl: './about-fekra-card.component.html',
  styleUrls: ['./about-fekra-card.component.css'],
  animations: [
    trigger('openClose', [
      // ...
      state(
        'open',
        style({
          height: 'auto',
        })
      ),
      state(
        'closed',
        style({
          height: '18.8545vw',
        })
      ),
      transition('open => closed', [animate('5s')]),
      transition('closed => open', [animate('5s')]),
    ]),
  ],
})
export class AboutFekraCardComponent implements OnInit, AfterViewInit {
  @Input() section!: Section;
  isOpen = false;
  constructor() {}

  ngOnInit(): void {}
  ngAfterViewInit(): void {
    setTimeout(() => {
      let cards = document.querySelectorAll('.card');
      cards.forEach((card) => {
        card.classList.remove('animate__animated');
        card.classList.remove('animate__fadeInUp');
      });
    }, 1500);
  }
  expansion(id: number) {
    this.isOpen = !this.isOpen;
    let section = document.getElementById(id.toString());
    section!.classList.toggle('expansion');
  }
}
