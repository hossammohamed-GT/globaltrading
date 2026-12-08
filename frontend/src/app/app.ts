import { Component, ElementRef, Injector, afterNextRender, inject, signal } from '@angular/core';
import { Theme } from './core/theme';
import { ShowroomIntro } from './intro/showroom-intro';
import { Home } from './home/home';
import { SiteFooter } from './home/site-footer';

@Component({
  imports: [ShowroomIntro, Home, SiteFooter],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly theme = inject(Theme);
  protected readonly introducing = signal(true);
  protected readonly introRevealing = signal(false);
  protected readonly logoAvailable = signal(true);
  protected readonly menuOpen = signal(false);
  private readonly injector = inject(Injector);
  private readonly root = inject<ElementRef<HTMLElement>>(ElementRef);

  protected replay(): void {
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.menuOpen.set(false);
    this.introRevealing.set(false);
    this.introducing.set(true);
  }

  protected closeMenu(button?: HTMLButtonElement): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    button?.focus();
  }

  protected revealIntro(): void {
    this.introRevealing.set(true);
  }

  protected finishIntro(moveFocus: boolean): void {
    this.introducing.set(false);
    if (moveFocus) afterNextRender(() => this.root.nativeElement.querySelector<HTMLElement>('main')?.focus({ preventScroll: true }), { injector: this.injector });
  }
}
