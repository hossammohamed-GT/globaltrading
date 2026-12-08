import { Component, DestroyRef, ElementRef, afterNextRender, inject, output, signal, viewChild } from '@angular/core';
import { Theme } from '../core/theme';
import { REVEAL_PARTS } from './reveal-parts';

@Component({
  selector: 'app-logo-intro',
  host: { '[class.is-revealing]': 'transitionActive()' },
  templateUrl: './logo-intro.html',
  styleUrls: ['./logo-intro.css', './logo-intro-effects.css', './logo-intro-responsive.css'],
})
export class LogoIntro {
  readonly done = output<boolean>();
  readonly revealing = output<void>();
  protected readonly transitionActive = signal(false);
  protected readonly theme = inject(Theme);
  protected readonly parts = REVEAL_PARTS;
  protected readonly categoriesList = [
    { name: 'SANITARY WARE', path: 'M12 4h13v5H13v11h16c0 9-5 12-11 12l-2 4h-7l3-6c-4-3-6-8-6-13h6V4Zm1 20h13M8 13h7', image: '/images/showroom/products/1620-112.webp' },
    { name: 'TILES', path: 'm5 13 15-8 15 8-15 8-15-8Zm0 8 15 8 15-8M5 29l15 8 15-8', image: '/images/intro/reveal-study-tiles.webp' },
    { name: 'LIGHTING', path: 'M20 3v8M8 28h24c-1-10-5-15-12-15S9 18 8 28Zm9 3a3 3 0 0 0 6 0M6 28h28M18 7h4', image: '/images/intro/reveal-study-lighting.webp' },
    { name: 'GLASS PARTITIONS', path: 'm6 6 14-3 14 3v29l-14 3-14-3V6Zm14-3v35M15 20v3m10-5v3', image: '/images/intro/reveal-study-partitions.webp' },
  ];
  private readonly mark = viewChild.required<ElementRef<HTMLImageElement>>('mark');
  private readonly veil = viewChild.required<ElementRef<HTMLElement>>('veil');
  private readonly pieces = viewChild.required<ElementRef<HTMLElement>>('pieces');
  private readonly artwork = viewChild.required<ElementRef<HTMLElement>>('artwork');
  private readonly plinth = viewChild.required<ElementRef<HTMLElement>>('plinth');
  private readonly setting = viewChild.required<ElementRef<HTMLElement>>('setting');
  private readonly signature = viewChild.required<ElementRef<HTMLElement>>('signature');
  private readonly sheen = viewChild.required<ElementRef<HTMLElement>>('sheen');
  private readonly composition = viewChild.required<ElementRef<HTMLElement>>('composition');
  private readonly country = viewChild.required<ElementRef<HTMLElement>>('country');
  private readonly categories = viewChild.required<ElementRef<HTMLElement>>('categories');
  private readonly products = viewChild.required<ElementRef<HTMLElement>>('products');
  private readonly orbit = viewChild.required<ElementRef<HTMLElement>>('orbit');
  private readonly blueRibbon = viewChild.required<ElementRef<HTMLElement>>('blueRibbon');
  private readonly silverRibbon = viewChild.required<ElementRef<HTMLElement>>('silverRibbon');
  private readonly progress = viewChild.required<ElementRef<HTMLElement>>('progress');
  private readonly progressBar = viewChild.required<ElementRef<HTMLElement>>('progressBar');
  private readonly portal = viewChild.required<ElementRef<HTMLElement>>('portal');
  private readonly spotlight = viewChild.required<ElementRef<HTMLElement>>('spotlight');
  private readonly darkness = viewChild.required<ElementRef<HTMLElement>>('darkness');
  private readonly enter = viewChild.required<ElementRef<HTMLElement>>('enter');
  private readonly destroyRef = inject(DestroyRef);
  private readonly animations: Animation[] = [];
  private readonly cleanup: (() => void)[] = [];
  private timeout?: ReturnType<typeof setTimeout>;
  private finished = false;
  private preparationFrame = 0;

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
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') this.finish(); };
    preference.addEventListener('change', reduce);
    window.addEventListener('resize', exit, { passive: true });
    document.addEventListener('visibilitychange', visibility);
    document.addEventListener('keydown', escape);
    this.cleanup.push(
      () => preference.removeEventListener('change', reduce),
      () => window.removeEventListener('resize', exit),
      () => document.removeEventListener('visibilitychange', visibility),
      () => document.removeEventListener('keydown', escape),
    );
    this.timeout = setTimeout(exit, 8000);
    const images = [...this.artwork().nativeElement.querySelectorAll('img')];
    Promise.all(images.map(image => image.decode())).then(() => {
      if (this.finished || this.destroyRef.destroyed) return;
      // Paint the low-alpha layers before starting the shared motion clock.
      this.preparationFrame = requestAnimationFrame(() => {
        this.preparationFrame = requestAnimationFrame(() => {
          if (!this.finished && !this.destroyRef.destroyed) this.play();
        });
      });
    }).catch(exit);
  }

  private play(): void {
    clearTimeout(this.timeout);
    this.timeout = setTimeout(() => this.finish(), 8000);
    const epoch = document.timeline.currentTime;
    const ease = 'cubic-bezier(.2,.75,.2,1)';
    const animate = (element: Element, frames: Keyframe[], timing: KeyframeAnimationOptions) => {
      const animation = element.animate(frames, { fill: 'both', ...timing });
      animation.startTime = epoch;
      this.animations.push(animation);
      return animation;
    };
    animate(this.darkness().nativeElement, [{ opacity: 1 }, { opacity: .87, offset: .18 }, { opacity: .3, offset: .6 }, { opacity: 0 }], { duration: 4300 });
    animate(this.spotlight().nativeElement, [{ opacity: 0, transform: 'scaleX(.5)' }, { opacity: 1, offset: .25 }, { opacity: .6, offset: .7 }, { opacity: 0, transform: 'scaleX(1.2)' }], { duration: 3800 });
    animate(this.plinth().nativeElement, [{ opacity: 0 }, { opacity: 1 }], { delay: 650, duration: 600 });
    const centered = innerWidth > 760 && innerHeight > 450;
    animate(this.composition().nativeElement, [{ transform: centered ? 'translateX(calc(-50% + 15.8vw)) scale(.92)' : 'translateX(-50%) scale(.92)' }, { transform: 'translateX(-50%) scale(1)' }], { delay: 3350, duration: 850, easing: ease });
    const choreography = [
      { name: 'foundation', delay: 850, duration: 850, from: 'translate3d(0,35%,0) scale(.6)' },
      { name: 'architecture', delay: 1100, duration: 1200, from: 'translate3d(0,-35%,0) scale(.8)' },
      { name: 'silver-orbit', delay: 700, duration: 1500, from: 'translate3d(-35%,22%,0) rotate(-65deg) scale(1.3)' },
      { name: 'blue-orbit', delay: 850, duration: 1550, from: 'translate3d(35%,-18%,0) rotate(70deg) scale(1.3)' },
      { name: 'global', delay: 1800, duration: 800, from: 'translate3d(-10%,12%,0)' },
      { name: 'trading', delay: 1950, duration: 750, from: 'translate3d(10%,12%,0)' },
    ];
    for (const part of choreography) {
      const image = this.artwork().nativeElement.querySelector(`[data-logo-part="${part.name}"]`)!;
      animate(image, [{ opacity: 0, transform: part.from }, { opacity: 1, offset: .3 }, { opacity: 1, transform: 'none' }], { delay: part.delay, duration: part.duration, easing: ease });
    }
    // Material layers and settled image share identical pixels at the handoff.
    animate(this.pieces().nativeElement, [{ opacity: 1 }, { opacity: 0 }], { delay: 2700, duration: 1 });
    animate(this.mark().nativeElement, [{ opacity: 0 }, { opacity: 1 }], { delay: 2700, duration: 1 });
    animate(this.sheen().nativeElement, [{ opacity: 0, transform: 'translateX(-110%)' }, { opacity: .5, offset: .45 }, { opacity: 0, transform: 'translateX(110%)' }], { delay: 2100, duration: 1100, easing: 'ease-in-out' });
    animate(this.country().nativeElement, [{ opacity: 0 }, { opacity: 1 }], { delay: 2300, duration: 600 });
    animate(this.products().nativeElement, [{ opacity: 0, transform: 'translateY(25px) scale(.94)' }, { opacity: 1, offset: .25 }, { opacity: 1, offset: .62 }, { opacity: 0, transform: 'translateY(-15px) scale(1.05)' }], { delay: 2700, duration: 1100, easing: ease });
    animate(this.orbit().nativeElement, [{ opacity: 0 }, { opacity: 1, offset: .18 }, { opacity: 1, offset: .75 }, { opacity: 0 }], { delay: 700, duration: 3600 });
    animate(this.orbit().nativeElement, [{ transform: centered ? 'translate(calc(-50% + 15.8vw),-50%)' : 'translate(-50%,-50%)' }, { transform: 'translate(-50%,-50%)' }], { delay: 3350, duration: 850, easing: ease });
    animate(this.blueRibbon().nativeElement, [{ transform: 'rotate(-35deg) scaleX(.5)' }, { transform: 'rotate(12deg) scaleX(1)' }], { delay: 700, duration: 3500, easing: ease });
    animate(this.silverRibbon().nativeElement, [{ transform: 'rotate(35deg) scaleX(.5)' }, { transform: 'rotate(-12deg) scaleX(1)' }], { delay: 700, duration: 3500, easing: ease });
    animate(this.signature().nativeElement, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { delay: 3450, duration: 650, easing: ease });
    animate(this.categories().nativeElement, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { delay: 3600, duration: 650, easing: ease });
    animate(this.enter().nativeElement, [{ opacity: .55 }, { opacity: 1 }], { delay: 3600, duration: 650 });
    animate(this.progress().nativeElement, [{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .8 }, { opacity: 0 }], { delay: 3700, duration: 600 });
    animate(this.progressBar().nativeElement, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { delay: 3700, duration: 550, easing: ease });
    // A growing transparent aperture reveals the actual homepage underneath.
    const cue = animate(this.darkness().nativeElement, [{ visibility: 'visible' }, { visibility: 'hidden' }], { duration: 4500 });
    cue.finished.then(() => { if (!this.finished) { this.transitionActive.set(true); this.revealing.emit(); } }).catch(() => {});
    const radius = Math.ceil(Math.hypot(innerWidth, innerHeight));
    animate(this.veil().nativeElement, [{ '--portal-radius': '0px' }, { '--portal-radius': `${radius}px` }], { delay: 4500, duration: 1500, easing: 'cubic-bezier(.55,0,.25,1)' });
    animate(this.portal().nativeElement, [{ opacity: 0, '--portal-radius': '0px' }, { opacity: 1, offset: .08 }, { opacity: .85, offset: .8 }, { opacity: 0, '--portal-radius': `${radius}px` }], { delay: 4500, duration: 1500, easing: 'cubic-bezier(.55,0,.25,1)' });
    animate(this.enter().nativeElement, [{ opacity: 1 }, { opacity: 0 }], { delay: 4500, duration: 250 });
    const end = animate(this.spotlight().nativeElement, [{ visibility: 'visible' }, { visibility: 'hidden' }], { duration: 6000 });
    end.finished.then(() => this.finish()).catch(() => {});
  }

  private dispose(): void {
    clearTimeout(this.timeout);
    cancelAnimationFrame(this.preparationFrame);
    this.animations.splice(0).forEach(animation => animation.cancel());
    this.cleanup.splice(0).forEach(dispose => dispose());
  }
}
