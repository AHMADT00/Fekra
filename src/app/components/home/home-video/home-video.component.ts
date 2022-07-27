import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home-video',
  templateUrl: './home-video.component.html',
  styleUrls: ['./home-video.component.css'],
})
export class HomeVideoComponent implements OnInit {
  videoIPlaylist = [
    {
      name: 'VIDEO 1',
      src: '../../../assets/videos/test.mp4',
      type: 'video/mp4',
    },
    {
      name: 'VIDEO 2',
      src: 'http://static.videogular.com/assets/videos/videogular.mp4',
      type: 'video/mp4',
    },
    {
      name: 'VIDEO 3',
      src: 'http://static.videogular.com/assets/videos/elephants-dream.mp4',
      type: 'video/mp4',
    },
  ];

  activeIndex = 0;
  currentVid = this.videoIPlaylist[this.activeIndex];
  data: any;
  constructor() {}

  ngOnInit() {}
  invokePlaylist(data: any) {
    this.data = data;

    this.data
      .getDefaultMedia()
      .subscriptions.loadedMetadata.subscribe(this.evokeVideo.bind(this));
    this.data
      .getDefaultMedia()
      .subscriptions.ended.subscribe(this.nextVdo.bind(this));
  }

  nextVdo() {
    this.activeIndex++;

    if (this.activeIndex === this.videoIPlaylist.length) {
      this.activeIndex = 0;
    }

    this.currentVid = this.videoIPlaylist[this.activeIndex];
  }

  evokeVideo() {
    this.data.play();
  }

  startPlayer(item: any, index: number) {
    this.activeIndex = index;
    this.currentVid = item;
  }
}
