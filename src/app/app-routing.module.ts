import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutFekraComponent } from './components/about-fekra/about-fekra.component';
import { HomeComponent } from './components/home/home.component';
import { JudgesComponent } from './components/judges/judges.component';
import { JuryInfoComponent } from './components/judges/jury-info/jury-info.component';
import { NewsComponent } from './components/news/news.component';
import { ProjectInfoComponent } from './components/projects/project-info/project-info.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { RegisterComponent } from './components/register/register.component';
import { VoteComponent } from './components/vote/vote.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'aboutFekra', component: AboutFekraComponent },
  { path: 'jury', component: JudgesComponent },
  { path: 'jury/:id', component: JuryInfoComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'projects/:id', component: ProjectInfoComponent },
  { path: 'vote', component: VoteComponent },
  { path: 'news', component: NewsComponent },
  { path: 'register', component: RegisterComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
