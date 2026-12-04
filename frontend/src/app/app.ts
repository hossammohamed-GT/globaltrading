import { Component, inject, signal } from '@angular/core';
import { Theme } from './core/theme';
import { LogoIntro } from './intro/logo-intro';

@Component({
  imports: [LogoIntro],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly theme = inject(Theme);
  protected readonly introducing = signal(true);
  protected readonly logoAvailable = signal(true);

  protected replay(): void {
    this.introducing.set(true);
  }

  protected finishIntro(moveFocus: boolean): void {
    this.introducing.set(false);
    if (moveFocus) queueMicrotask(() => document.getElementById('main')?.focus({ preventScroll: true }));
  }
}
