import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { DarkModeService } from 'angular-dark-mode';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit, AfterViewInit {
  x = 'unset';
  btn!: string;
  dark_mode!: string;
  darkMode!: boolean;
  darkMode$: Observable<boolean> = this.darkModeService.darkMode$;
  Language = 'en';
  isOpen = true;
  tab: any;
  constructor(
    public translate: TranslateService,
    private darkModeService: DarkModeService
  ) {
    translate.addLangs(['en', 'ar']);
    translate.setDefaultLang('en');
  }
  switchLanguage(lang: string) {
    if (lang == 'en') {
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--direction',
        'row'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--direction-reverse',
        'row-reverse'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--text-align',
        'left'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--direction-text',
        'ltr'
      );
    } else {
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--direction-reverse',
        'row'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--direction',
        'row-reverse'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--text-align',
        'right'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--direction-text',
        'rtl'
      );
    }
    this.translate.use(lang);
    this.Language = lang;
    this.moveLine();
  }
  toggleClass(event: any) {
    this.moveLine();
    let tabs = document.querySelectorAll('.tab');
    tabs.forEach((tab) => {
      if (tab.classList.contains('selected')) {
        tab.classList.remove('selected');
      }
    });
    event.target.classList.add('selected');
  }
  moveLine() {
    setTimeout(() => {
      let selected = document.querySelector('.selected') as HTMLElement;
      (document.querySelector('.line') as HTMLElement).style.setProperty(
        'width',
        selected.clientWidth + 'px'
      );
      (document.querySelector('.line') as HTMLElement).style.setProperty(
        'left',
        selected.offsetLeft + 'px'
      );
    }, 0);
  }
  ngAfterViewInit(): void {}

  ngOnInit(): void {
    setTimeout(() => {
      let selected = document.querySelector('.selected') as HTMLElement;
      (document.querySelector('.line') as HTMLElement).style.setProperty(
        'width',
        selected.clientWidth + 'px'
      );
      (document.querySelector('.line') as HTMLElement).style.setProperty(
        'left',
        selected.offsetLeft + 'px'
      );
    }, 1000);
    let tabs = document.querySelectorAll('.tab');
    tabs.forEach((tab) => {
      if (
        window.location.href ==
        document.location.origin + tab.getAttribute('routerLink')
      ) {
        tab.classList.add('selected');
      }
    });
    this.darkMode$.subscribe((x) => (this.darkMode = x));
    if (this.darkMode == true) {
      this.dark_mode = 'dark_mode';
      this.btn = 'dark_mode_btn';
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--color-bg',
        'black'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--p-color',
        '#FFFFFF'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--bg-gray',
        '#474747'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--blue-white',
        '#FFFFFF'
      );
    } else {
      this.btn = '';
      this.dark_mode = '';
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--color-bg',
        '#f8f8f8'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--p-color',
        '#383838'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--bg-gray',
        '#FFFFFF'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--blue-white',
        '#0854C2'
      );
    }
  }

  onToggle(): void {
    this.darkModeService.toggle();
    this.darkMode$.subscribe((x) => (this.darkMode = x));
    if (this.darkMode == true) {
      this.dark_mode = 'dark_mode';
      this.btn = 'dark_mode_btn';
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--color-bg',
        'black'
      );
      let textsection = document.querySelector('.textsection');
      if (textsection != null) {
        (textsection as HTMLElement).style.setProperty('color', 'white');
      }
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--p-color',
        '#FFFFFF'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--bg-gray',
        '#474747'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--blue-white',
        '#FFFFFF'
      );
      (document.querySelector('.designed-by') as HTMLElement).setAttribute(
        'src',
        'assets/images/DESIGNED BY DIGIDIA.png'
      );
    } else {
      this.btn = '';
      this.dark_mode = '';
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--color-bg',
        '#f8f8f8'
      );
      let textsection = document.querySelector('.textsection');
      if (textsection != null) {
        (textsection as HTMLElement).style.setProperty('color', '#707070');
      }
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--p-color',
        '#383838'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--bg-gray',
        '#FFFFFF'
      );
      (document.querySelector(':root') as HTMLElement).style.setProperty(
        '--blue-white',
        '#0854C2'
      );
      (document.querySelector('.designed-by') as HTMLElement).setAttribute(
        'src',
        'assets/images/designed by digidia BLACK.png'
      );
    }
  }
}
