import { Section } from 'src/app/interfaces/section';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-fekra-tab',
  templateUrl: './about-fekra-tab.component.html',
  styleUrls: ['./about-fekra-tab.component.css'],
})
export class AboutFekraTabComponent implements OnInit {
  @Input() section!: Section;

  constructor() {}

  ngOnInit(): void {}
  getSection(id: number) {
    let section = document.getElementById(id.toString());
    section!.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'nearest',
    });
  }
}
