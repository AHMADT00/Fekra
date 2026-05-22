import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { DarkModeService } from 'angular-dark-mode';
import { Observable } from 'rxjs';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit, AfterViewInit {
  Auth = {
    email: 'Email',
    password: 'Password',
  };
  x = 'unset';
  btn!: string;
  dark_mode!: string;
  darkMode!: boolean;
  darkMode$: Observable<boolean> = this.darkModeService.darkMode$;
  Language = 'en';
  isOpen = true;
  tab: any;
  firstTime = true;
  display: boolean = false;

  constructor(
    public translate: TranslateService,
    private darkModeService: DarkModeService,
    private router: Router
  ) {
    translate.addLangs(['en', 'ar']);
    translate.setDefaultLang('en');
    router.events.subscribe((val) => {
      if (val instanceof NavigationEnd) {
        let selected = document.querySelector('.selected');
        if (selected?.classList.contains('selected')) {
          selected.classList.remove('selected');
        }
        let tabs = document.querySelectorAll('.tab');
        tabs.forEach((tab, index) => {
          let routerLink = tab.getAttribute('routerLink')
            ? tab.getAttribute('routerLink')?.toString()
            : '';
          if (window.location.href.includes(routerLink ? routerLink : '')) {
            tab.classList.add('selected');
          }
          if (index === tabs.length - 1 && this.firstTime) {
            this.moveLine(1000);
            this.firstTime = false;
          } else if (index === tabs.length - 1) {
            this.moveLine(0);
          }
        });
      }
    });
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
    this.moveLine(50);
  }
  // toggleClass(event: any) {
  //   this.moveLine(0);
  //   let tabs = document.querySelectorAll('.tab');
  //   tabs.forEach((tab) => {
  //     if (tab.classList.contains('selected')) {
  //       tab.classList.remove('selected');
  //     }
  //   });
  //   event.classList.add('selected');
  // }
  moveLine(time: number) {
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth',
      });
      let selected = document.querySelector('.selected') as HTMLElement;
      if (selected) {
        (document.querySelector('.line') as HTMLElement).style.setProperty(
          'width',
          selected.clientWidth + 'px'
        );
        (document.querySelector('.line') as HTMLElement).style.setProperty(
          'left',
          selected.offsetLeft + 'px'
        );
      } else {
        (document.querySelector('.line') as HTMLElement).style.setProperty(
          'width',
          '0px'
        );
      }
    }, time);
  }
  ngAfterViewInit(): void {}
  ngOnInit(): void {
    // let tabs = document.querySelectorAll('.tab');
    // tabs.forEach((tab, index) => {
    //   let routerLink = tab.getAttribute('routerLink')
    //     ? tab.getAttribute('routerLink')?.toString()
    //     : '';
    //   if (window.location.href.includes(routerLink ? routerLink : '')) {
    //     tab.classList.add('selected');
    //   }
    //   if (index === tabs.length - 1) {
    //     this.moveLine(1000);
    //   }
    // });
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
  goToRegister() {
    this.router.navigate(['register']);
  }
}
