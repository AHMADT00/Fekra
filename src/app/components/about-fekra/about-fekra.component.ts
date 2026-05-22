import { Component, OnInit } from '@angular/core';
import { Section } from 'src/app/interfaces/section';

@Component({
  selector: 'app-about-fekra',
  templateUrl: './about-fekra.component.html',
  styleUrls: ['./about-fekra.component.css'],
})
export class AboutFekraComponent implements OnInit {
  constructor() {}
  sections: Section[] = [
    {
      id: 1,
      name: 'about fekra',
      logo: 'assets/svg/about fekra.svg',
      image: 'assets/images/About-Fekra.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own',
    },
    {
      id: 2,
      name: 'fekra message',
      logo: 'assets/svg/fekra essage.svg',
      image: 'assets/images/About-Fekra.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 3,
      name: 'fekra vision',
      logo: 'assets/svg/fekra vision.svg',
      image: 'assets/images/About-Fekra.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 4,
      name: 'fekra goals',
      logo: 'assets/svg/fekra goals.svg',
      image: 'assets/images/About-Fekra.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 5,
      name: 'competition phases',
      logo: 'assets/svg/Competition Phases.svg',
      image: 'assets/images/About-Fekra.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 6,
      name: 'the participating',
      logo: 'assets/svg/The participating.svg',
      image: 'assets/images/About-Fekra.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 7,
      name: 'competition guidelines',
      logo: 'assets/svg/Competition guidelines.svg',
      image: 'assets/images/About-Fekra.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 8,
      name: 'terms and conditions',
      logo: 'assets/svg/Terms and Conditions.svg',
      image: 'assets/images/About-Fekra.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 9,
      name: 'join the competition',
      logo: 'assets/svg/JOIN the competition.svg',
      image: 'assets/images/About-Fekra.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
  ];
  ngOnInit(): void {}
}
