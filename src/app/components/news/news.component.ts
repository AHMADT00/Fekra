import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.css'],
})
export class NewsComponent implements OnInit {
  tab = -1;
  dataFromChild: any;
  first_text = '';
  last_text = '';
  text =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consecteturadipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
  videoIPlaylist = [
    {
      id: 1,
      name: 'VIDEO 1',
      src: '../../../assets/videos/test.mp4',
      descrption: 'EPISODE 1 - SEASON 1',
      img_path: '../../../assets/svg/video player.svg',
      type: 'video/mp4',
    },
    {
      id: 2,
      name: 'VIDEO 2',
      src: 'http://static.videogular.com/assets/videos/videogular.mp4',
      descrption: 'EPISODE 2 - SEASON 1',
      img_path: '../../../assets/svg/video player.svg',
      type: 'video/mp4',
    },
    {
      id: 3,
      name: 'VIDEO 3',
      src: 'http://static.videogular.com/assets/videos/elephants-dream.mp4',
      descrption: 'EPISODE 3 - SEASON 1',
      img_path: '../../../assets/svg/video player.svg',
      type: 'video/mp4',
    },
    {
      id: 4,
      name: 'VIDEO 4',
      src: '../../../assets/videos/test.mp4',
      descrption: 'EPISODE 4 - SEASON 1',
      img_path: '../../../assets/svg/video player.svg',
      type: 'video/mp4',
    },
    {
      id: 5,
      name: 'VIDEO 5',
      src: '../../../assets/videos/test.mp4',
      descrption: 'EPISODE 5 - SEASON 1',
      img_path: '../../../assets/svg/video player.svg',
      type: 'video/mp4',
    },
    {
      id: 6,
      name: 'VIDEO 6',
      src: '../../../assets/videos/test.mp4',
      descrption: 'EPISODE 6 - SEASON 1',
      img_path: '../../../assets/svg/video player.svg',
      type: 'video/mp4',
    },
    {
      id: 7,
      name: 'VIDEO 7',
      src: '../../../assets/videos/test.mp4',
      descrption: 'EPISODE 7 - SEASON 1',
      img_path: '../../../assets/svg/video player.svg',
      type: 'video/mp4',
    },
    {
      id: 8,
      name: 'VIDEO 8',
      src: '../../../assets/videos/test.mp4',
      descrption: 'EPISODE 8 - SEASON 1',
      img_path: '../../../assets/svg/video player.svg',
      type: 'video/mp4',
    },
    {
      id: 9,
      name: 'VIDEO 9',
      src: '../../../assets/videos/test.mp4',
      descrption: 'EPISODE 9 - SEASON 1',
      img_path: '../../../assets/svg/video player.svg',
      type: 'video/mp4',
    },
  ];
  onlineVideo = {
    id: 1,
    name: 'WATCHING NOW',
    src: '../../../assets/videos/test.mp4',
    descrption: 'FEKRA PROGRAM ONLINE',
    img_path: '../../../assets/svg/video player.svg',
    type: 'video/mp4',
  };
  activeIndex = 0;
  currentVid = this.videoIPlaylist[this.activeIndex];
  data: any;
  constructor() {}
  ngOnInit(): void {}
  invokePlaylist(data: any) {
    this.data = data;

    this.data
      .getDefaultMedia()
      .subscriptions.loadedMetadata.subscribe(this.evokeVideo.bind(this));
    // this.data
    //   .getDefaultMedia()
    //   .subscriptions.ended.subscribe(this.nextVdo.bind(this));
  }
  // nextVdo() {
  //   this.activeIndex++;

  //   if (this.activeIndex === this.videoIPlaylist.length) {
  //     this.activeIndex = 0;
  //   }

  //   this.currentVid = this.videoIPlaylist[this.activeIndex];
  // }

  evokeVideo() {
    this.data.play();
  }

  startPlayer(item: any, index: number) {
    this.activeIndex = index;
    this.currentVid = item;
  }
  show(tab: any) {
    if (this.text.length > 2000) {
      this.first_text = this.text.substring(
        0,
        this.text.indexOf('.', 2000) + 1
      );
      this.last_text = this.text.substring(
        this.text.indexOf('.', 2000) + 1,
        this.text.length
      );
    } else {
      this.first_text = this.text;
    }
    let news_buttons = document.querySelectorAll('.news-button');
    let news_buttons_p = document.querySelectorAll('.news-button p');
    if (this.tab != -1) {
      (document.querySelector('.news') as HTMLElement).style.padding =
        '10.9375vw 0 10.78125vw';
      (document.querySelector('.news') as HTMLElement).style.height = '27.24vw';
      (document.querySelector('.text') as HTMLElement).classList.remove(
        'after-click-text'
      );
      news_buttons.forEach((news_button, index) => {
        (news_button as HTMLElement).style.zIndex = '0';
        (news_buttons_p[index] as HTMLElement).classList.remove(
          'after-click-p'
        );
        (news_button as HTMLElement).style.transform = 'translatex(0vw)';
        (news_button as HTMLElement).style.opacity = '1';
      });
      this.tab = -1;
    } else {
      (document.querySelector('.news') as HTMLElement).style.padding =
        '4.91vw 0px 4.166665vw';
      (document.querySelector('.news') as HTMLElement).style.height =
        '23.2165vw';
      (document.querySelector('.text') as HTMLElement).classList.add(
        'after-click-text'
      );
      news_buttons.forEach((news_button, index) => {
        (news_button as HTMLElement).style.transform =
          'translatex(' + index * -8.12 + 'vw)';
        if (news_button == tab) {
          (news_button as HTMLElement).style.zIndex = '1';
          (news_buttons_p[index] as HTMLElement).classList.add('after-click-p');
          this.tab = index;
        } else {
          (news_button as HTMLElement).style.opacity = '0';
        }
      });
    }
  }
}
