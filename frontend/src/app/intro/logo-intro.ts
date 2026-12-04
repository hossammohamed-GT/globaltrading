import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-logo-intro',
  templateUrl: './logo-intro.html',
  styleUrl: './logo-intro.css',
})
export class LogoIntro {
  readonly target = input.required<HTMLElement>();
  readonly done = output<boolean>();
  private readonly flight = viewChild.required<ElementRef<HTMLElement>>('flight');
  private readonly mark = viewChild.required<ElementRef<HTMLImageElement>>('mark');
  private readonly backdrop = viewChild.required<ElementRef<HTMLElement>>('backdrop');
  private readonly flare = viewChild.required<ElementRef<HTMLElement>>('flare');
  private readonly caption = viewChild.required<ElementRef<HTMLElement>>('caption');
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
    if (preference.matches || connection?.saveData || !this.flight().nativeElement.animate) {
      this.finish();
      return;
    }
    const reduce = () => { if (preference.matches) this.finish(); };
    const resize = () => this.finish();
    const visibility = () => { if (document.hidden) this.finish(); };
    preference.addEventListener('change', reduce);
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', visibility);
    this.cleanup.push(
      () => preference.removeEventListener('change', reduce),
      () => window.removeEventListener('resize', resize),
      () => document.removeEventListener('visibilitychange', visibility),
    );
    this.timeout = setTimeout(() => this.finish(), 4500);
    const mark = this.mark().nativeElement;
    mark.decode().then(() => {
      if (!this.finished && !this.destroyRef.destroyed) this.play();
    }).catch(() => this.finish());
  }

  private play(): void {
    const flight = this.flight().nativeElement;
    const start = flight.getBoundingClientRect();
    const target = this.target().getBoundingClientRect();
    if (!start.width || !target.width) { this.finish(); return; }
    flight.style.left = `${start.left}px`;
    flight.style.top = `${start.top}px`;
    flight.style.transform = 'none';
    flight.style.opacity = '1';

    this.animations.push(this.mark().nativeElement.animate(
      [{ opacity: 0, transform: 'translateY(14px) scale(.97)' }, { opacity: 1, transform: 'none' }],
      { duration: 1000, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' },
    ));
    this.animations.push(this.flare().nativeElement.animate(
      [{ transform: 'translateX(-160%)', opacity: 0 }, { opacity: .65, offset: .45 },
        { transform: 'translateX(180%)', opacity: 0 }],
      { delay: 150, duration: 1300, easing: 'ease-in-out', fill: 'both' },
    ));
    this.animations.push(this.caption().nativeElement.animate(
      [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, offset: .3 },
        { opacity: 1, offset: .72 }, { opacity: 0, transform: 'translateY(-5px)' }],
      { delay: 300, duration: 1700, fill: 'both' },
    ));
    this.animations.push(this.backdrop().nativeElement.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { delay: 1600, duration: 1200, easing: 'ease-in-out', fill: 'both' },
    ));
    const dock = flight.animate(
      [{ transform: 'translate3d(0,0,0) scale(1)' },
        { transform: `translate3d(${target.left - start.left}px,${target.top - start.top}px,0) scale(${target.width / start.width})` }],
      { delay: 1450, duration: 1450, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'both' },
    );
    this.animations.push(dock);
    dock.finished.then(() => this.finish()).catch(() => {});
  }

  private dispose(): void {
    clearTimeout(this.timeout);
    this.animations.splice(0).forEach(animation => animation.cancel());
    this.cleanup.splice(0).forEach(cleanup => cleanup());
  }
}
