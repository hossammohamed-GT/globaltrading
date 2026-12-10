import { Component } from '@angular/core';
import { HomeComponent } from './home/home.component';
import { IntroComponent } from './intro/intro.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HomeComponent, IntroComponent],
  templateUrl: './app.html',
})
export class AppComponent {
  showIntro = true;
  homeVisible = false;
  homeRevealing = false;

  revealHome(): void {
    this.homeVisible = true;
    this.homeRevealing = true;
  }

  finishIntro(): void {
    this.showIntro = false;
    this.homeRevealing = false;
  }
}
