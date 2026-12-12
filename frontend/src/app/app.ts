import { Component } from '@angular/core';
import { HomePageComponent } from './home/home-page/home-page.component';
import { IntroComponent } from './intro/intro.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IntroComponent, HomePageComponent],
  templateUrl: './app.html',
})
export class AppComponent {}
