import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';

import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { HomeSliderComponent } from './components/home/home-slider/home-slider.component';
import { CircularSliderModule } from './circular-slider/circular-slider.module';
import { HomeComponent } from './components/home/home.component';
import { HomeVideoComponent } from './components/home/home-video/home-video.component';
import { VgCoreModule } from '@videogular/ngx-videogular/core';
import { VgControlsModule } from '@videogular/ngx-videogular/controls';
import { VgBufferingModule } from '@videogular/ngx-videogular/buffering';
import { VgOverlayPlayModule } from '@videogular/ngx-videogular/overlay-play';
import { StepsModule } from 'primeng/steps';
import { CotactUsComponent } from './components/home/cotact-us/cotact-us.component';
import { SocialMediaComponent } from './components/social-media/social-media.component';
import { JudgesSliderComponent } from './components/home/judges-slider/judges-slider.component';
import { CarouselModule } from 'primeng/carousel';
import { FooterComponent } from './components/footer/footer.component';
import { AboutFekraComponent } from './components/about-fekra/about-fekra.component';
import { JudgesComponent } from './components/judges/judges.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { VoteComponent } from './components/vote/vote.component';
import { NewsComponent } from './components/news/news.component';
import { AboutFekraCardComponent } from './components/about-fekra/about-fekra-card/about-fekra-card.component';
import { AboutFekraTabComponent } from './components/about-fekra/about-fekra-tab/about-fekra-tab.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeSliderComponent,
    HomeComponent,
    HomeVideoComponent,
    CotactUsComponent,
    SocialMediaComponent,
    JudgesSliderComponent,
    FooterComponent,
    AboutFekraComponent,
    JudgesComponent,
    ProjectsComponent,
    VoteComponent,
    NewsComponent,
    AboutFekraCardComponent,
    AboutFekraTabComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FormsModule,
    CircularSliderModule,
    HttpClientModule,
    RouterModule.forRoot([
      { path: '', component: HomeComponent },
      { path: 'aboutFekra', component: AboutFekraComponent },
      { path: 'judges', component: JudgesComponent },
      { path: 'projects', component: ProjectsComponent },
      { path: 'vote', component: VoteComponent },
      { path: 'news', component: NewsComponent },
    ]),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: httpTranslateLoader,
        deps: [HttpClient],
      },
    }),
    VgCoreModule,
    VgControlsModule,
    VgBufferingModule,
    VgOverlayPlayModule,
    StepsModule,
    CarouselModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}

export function httpTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http);
}
