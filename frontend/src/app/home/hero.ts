import { Component, input } from '@angular/core';
import { SceneMotion } from './scene-motion';

@Component({
  selector: 'app-home-hero',
  imports: [SceneMotion],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class HomeHero {
  readonly ready = input(false);
}
