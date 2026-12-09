import { Component, signal } from '@angular/core';
import { LiquidIntro } from './intro/liquid-intro/liquid-intro';

@Component({
  imports: [LiquidIntro],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly introducing = signal(true);
  protected readonly introRevealing = signal(false);

  protected revealIntro(): void {
    this.introRevealing.set(true);
  }

  protected finishIntro(moveFocus: boolean): void {
    this.introducing.set(false);
    if (moveFocus) {
      document.getElementById('main')?.focus();
    }
  }
}
