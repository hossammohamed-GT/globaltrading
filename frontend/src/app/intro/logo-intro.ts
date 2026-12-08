import { Component, DestroyRef, ElementRef, afterNextRender, inject, output, viewChild } from '@angular/core';

@Component({
  selector: 'app-logo-intro',
  templateUrl: './logo-intro.html',
  styleUrl: './logo-intro.css',
})
export class LogoIntro {
  readonly done = output<boolean>();
  private readonly mark = viewChild.required<ElementRef<HTMLImageElement>>('mark');
  private readonly veil = viewChild.required<ElementRef<HTMLElement>>('veil');
  private readonly identity = viewChild.required<ElementRef<HTMLElement>>('identity');
  private readonly destroyRef = inject(DestroyRef);
  private readonly animations: Animation[] = [];
  private readonly cleanup: (() => void)[] = [];
  private timeout?: ReturnType<typeof setTimeout>;
  private finished = false;

  constructor() {
    afterNextRender(() => this.start());
    this.destroyRef.onDestroy(() => this.dispose());
  }

  finish(): void {
    if (this.finished || this.destroyRef.destroyed) return;
    this.finished = true;
    this.dispose();
    this.done.emit(document.activeElement?.classList.contains('skip-intro') ?? false);
  }

  private start(): void {
    if (!window.matchMedia) { this.finish(); return; }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) document.documentElement.dataset['effects'] = 'minimal';
    if (preference.matches || connection?.saveData || !this.veil().nativeElement.animate) { this.finish(); return; }
    const reduce = () => { if (preference.matches) this.finish(); };
    const exit = () => this.finish();
    const visibility = () => { if (document.hidden) this.finish(); };
    preference.addEventListener('change', reduce);
    window.addEventListener('resize', exit, { passive: true });
    document.addEventListener('visibilitychange', visibility);
    this.cleanup.push(
      () => preference.removeEventListener('change', reduce),
      () => window.removeEventListener('resize', exit),
      () => document.removeEventListener('visibilitychange', visibility),
    );
    this.timeout = setTimeout(exit, 3500);
    this.mark().nativeElement.decode().then(() => {
      if (this.finished || this.destroyRef.destroyed) return;
      this.animations.push(this.identity().nativeElement.animate([
        { opacity: 0, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'none' },
      ], { duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' }));
      const reveal = this.veil().nativeElement.animate([{ opacity: 1 }, { opacity: 0 }],
        { delay: 1500, duration: 700, easing: 'ease-in-out', fill: 'both' });
      this.animations.push(reveal);
      reveal.finished.then(() => this.finish()).catch(() => {});
    }).catch(exit);
  }

  private dispose(): void {
    clearTimeout(this.timeout);
    this.animations.splice(0).forEach(animation => animation.cancel());
    this.cleanup.splice(0).forEach(dispose => dispose());
  }
}
