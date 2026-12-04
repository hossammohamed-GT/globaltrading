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
  readonly globalLetters = [...'GLOBAL'];
  readonly tradingLetters = [...'TRADING'];
  readonly target = input.required<HTMLElement>();
  readonly done = output<boolean>();
  private readonly flight = viewChild.required<ElementRef<HTMLElement>>('flight');
  private readonly mark = viewChild.required<ElementRef<HTMLImageElement>>('mark');
  private readonly backdrop = viewChild.required<ElementRef<HTMLElement>>('backdrop');
  private readonly flare = viewChild.required<ElementRef<HTMLElement>>('flare');
  private readonly identity = viewChild.required<ElementRef<HTMLElement>>('identity');
  private readonly ambient = viewChild.required<ElementRef<HTMLElement>>('ambient');
  private readonly orbit = viewChild.required<ElementRef<SVGEllipseElement>>('orbit');
  private readonly counter = viewChild.required<ElementRef<HTMLElement>>('counter');
  private readonly phase = viewChild.required<ElementRef<HTMLElement>>('phase');
  private readonly console = viewChild.required<ElementRef<HTMLElement>>('console');
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly facetOne = viewChild.required<ElementRef<HTMLElement>>('facetOne');
  private readonly facetTwo = viewChild.required<ElementRef<HTMLElement>>('facetTwo');
  private readonly facetThree = viewChild.required<ElementRef<HTMLElement>>('facetThree');
  private readonly caption = viewChild.required<ElementRef<HTMLElement>>('caption');
  private readonly destroyRef = inject(DestroyRef);
  private readonly animations: Animation[] = [];
  private readonly cleanup: (() => void)[] = [];
  private timeout?: ReturnType<typeof setTimeout>;
  private completion?: ReturnType<typeof setTimeout>;
  private progressTick?: ReturnType<typeof setInterval>;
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
    this.timeout = setTimeout(() => this.finish(), 5500);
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

    const ease = 'cubic-bezier(.16,1,.3,1)';
    const facets = [this.facetOne(), this.facetTwo(), this.facetThree()];
    facets.forEach((facet, index) => {
      this.animate(facet.nativeElement, [
        { opacity: 0, transform: `translate3d(${(index - 1) * 24}px,${65 - index * 18}px,0)` },
        { opacity: 1, transform: 'none', offset: .65 },
        { opacity: 1, transform: 'none', offset: .92 },
        { opacity: 0, transform: 'none' },
      ], { delay: index * 140, duration: 1600, easing: ease });
    });
    this.animate(this.mark().nativeElement, [
      { opacity: 0, clipPath: 'inset(0 0 15% 0)' },
      { opacity: 1, clipPath: 'inset(0 0 15% 0)', offset: .15 },
      { opacity: 1, clipPath: 'inset(0 0 15% 0)', offset: .8 },
      { opacity: 1, clipPath: 'inset(0 0 0% 0)' },
    ], { delay: 1150, duration: 1750, easing: 'ease-in-out' });
    this.animate(this.flare().nativeElement, [
      { transform: 'translateX(-110%)', opacity: 0 },
      { opacity: .9, offset: .35 },
      { transform: 'translateX(110%)', opacity: 0 },
    ], { delay: 250, duration: 1450, easing: 'ease-in-out' });

    this.identity().nativeElement.querySelectorAll('.letter').forEach((letter, index) => {
      this.animate(letter, [
        { opacity: 0, transform: 'translate3d(0,115%,0) rotate(9deg)' },
        { opacity: 1, transform: 'translate3d(0,0,0) rotate(0deg)' },
      ], { delay: 620 + index * 42, duration: 1000, easing: ease });
    });
    this.animate(this.identity().nativeElement, [
      { opacity: 1, transform: 'translate3d(0,0,0) scale(1)' },
      { opacity: 0, transform: 'translate3d(0,-24px,0) scale(.96)' },
    ], { delay: 2370, duration: 470, easing: 'cubic-bezier(.7,0,.3,1)' });
    this.animate(this.caption().nativeElement, [
      { opacity: 0, transform: 'translateY(10px)' },
      { opacity: 1, transform: 'none', offset: .3 },
      { opacity: 1, transform: 'none', offset: .7 },
      { opacity: 0, transform: 'translateY(-5px)' },
    ], { delay: 1250, duration: 1550 });
    this.animate(this.ambient().nativeElement, [
      { opacity: 0, transform: 'translate(-50%,-50%) scale(.65)' },
      { opacity: .8, transform: 'translate(-50%,-50%) scale(1)', offset: .5 },
      { opacity: .2, transform: 'translate(-50%,-50%) scale(1.1)' },
    ], { duration: 3500, easing: ease });
    this.animate(this.orbit().nativeElement, [
      { strokeDashoffset: 1, opacity: 0 },
      { strokeDashoffset: .25, opacity: .75, offset: .6 },
      { strokeDashoffset: 0, opacity: 0 },
    ], { delay: 150, duration: 2850, easing: 'ease-in-out' });
    this.animate(this.backdrop().nativeElement, [{ opacity: 1 }, { opacity: 0 }],
      { delay: 3100, duration: 1000, easing: 'ease-in-out' });
    this.animate(this.console().nativeElement, [{ opacity: 1 }, { opacity: 0 }],
      { delay: 4000, duration: 180 });
    this.animate(this.track().nativeElement, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: 4000, easing: 'linear' });

    const dock = this.animate(flight, [
      { transform: 'translate3d(0,0,0) scale(1)' },
      { transform: `translate3d(${target.left - start.left}px,${target.top - start.top}px,0) scale(${target.width / start.width})` },
    ], { delay: 2800, duration: 1200, easing: 'cubic-bezier(.76,0,.24,1)' });

    // The readout reflects the animation clock, never simulated network loading.
    this.progressTick = setInterval(() => {
      const elapsed = Number(dock.currentTime ?? 0);
      const percent = Math.min(100, Math.floor(elapsed / 4000 * 100));
      this.counter().nativeElement.textContent = String(percent).padStart(3, '0');
      this.phase().nativeElement.textContent = elapsed < 1100 ? '01 / FORM' : elapsed < 2800 ? '02 / IDENTITY' : '03 / ARRIVAL';
    }, 80);
    dock.finished.then(() => {
      if (this.finished || this.destroyRef.destroyed) return;
      clearInterval(this.progressTick);
      this.counter().nativeElement.textContent = '100';
      this.completion = setTimeout(() => this.finish(), 180);
    }).catch(() => {});
  }

  private animate(element: Element, frames: Keyframe[], timing: KeyframeAnimationOptions): Animation {
    const animation = element.animate(frames, { ...timing, fill: 'both' });
    this.animations.push(animation);
    return animation;
  }

  private dispose(): void {
    clearTimeout(this.timeout);
    clearTimeout(this.completion);
    clearInterval(this.progressTick);
    this.animations.splice(0).forEach(animation => animation.cancel());
    this.cleanup.splice(0).forEach(cleanup => cleanup());
  }
}
