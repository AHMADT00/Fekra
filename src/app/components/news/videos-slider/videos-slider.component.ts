import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-videos-slider',
  templateUrl: './videos-slider.component.html',
  styleUrls: ['./videos-slider.component.css'],
})
export class VideosSliderComponent implements OnInit {
  @Input() videos: any;
  @Output() eventFromChild = new EventEmitter<any>();
  background: string = '';
  // videos = [
  //   {
  //     id: 1,
  //     name: 'video title',
  //     img_path: 'assets/images/slide_1.png',
  //     descrption: 'EPISODE 1 - SEASON 1',
  //   },
  //   {
  //     id: 2,
  //     name: 'video title',
  //     img_path: 'assets/images/slide_2.png',
  //     descrption: 'EPISODE 2 - SEASON 1',
  //   },
  //   {
  //     id: 3,
  //     name: 'video title',
  //     img_path: 'assets/images/slide_3.png',
  //     descrption: 'EPISODE 3 - SEASON 1',
  //   },
  //   {
  //     id: 4,
  //     name: 'video title',
  //     img_path: 'assets/images/slide_4.png',
  //     descrption: 'EPISODE 4 - SEASON 1',
  //   },
  //   {
  //     id: 5,
  //     name: 'video title',
  //     img_path: 'assets/images/slide_5.png',
  //     descrption: 'EPISODE 5 - SEASON 1',
  //   },
  //   {
  //     id: 6,
  //     name: 'video title',
  //     img_path: 'assets/images/slide_1.png',
  //     descrption: 'EPISODE 6 - SEASON 1',
  //   },
  //   {
  //     id: 7,
  //     name: 'video title',
  //     img_path: 'assets/images/slide_2.png',
  //     descrption: 'EPISODE 7 - SEASON 1',
  //   },
  //   {
  //     id: 8,
  //     name: 'video title',
  //     img_path: 'assets/images/slide_3.png',
  //     descrption: 'EPISODE 8 - SEASON 1',
  //   },
  //   {
  //     id: 9,
  //     name: 'video title',
  //     img_path: 'assets/images/slide_4.png',
  //     descrption: 'EPISODE 9 - SEASON 1',
  //   },
  //   {
  //     id: 10,
  //     name: 'video title',
  //     img_path: 'assets/images/slide_5.png',
  //     descrption: 'EPISODE 10 - SEASON 1',
  //   },
  // ];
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
  showProjectInfo(video: any) {
    this.eventFromChild.emit(video);
  }
  
}
