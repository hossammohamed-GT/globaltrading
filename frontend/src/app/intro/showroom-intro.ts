import { Component, DestroyRef, ElementRef, afterNextRender, inject, output, signal, viewChild } from '@angular/core';
import { SHOWROOM_LOGO_PARTS } from './showroom-logo-parts';
import { startShowroomGlobe } from './showroom-globe';

@Component({
  selector: 'app-showroom-intro',
  host: { '[class.is-revealing]': 'revealingPage()' },
  templateUrl: './showroom-intro.html',
  styleUrls: ['./showroom-intro.css', './showroom-intro-responsive.css'],
})
export class ShowroomIntro {
  readonly done = output<boolean>();
  readonly revealing = output<void>();
  protected readonly revealingPage = signal(false);
  protected readonly symbolParts = SHOWROOM_LOGO_PARTS.filter(part => part.group === 'symbol');
  protected readonly wordmarkParts = SHOWROOM_LOGO_PARTS.filter(part => part.group === 'wordmark');
  protected readonly divisions = [
    { id: 'sanitary', name: 'Sanitary Ware' },
    { id: 'tiles', name: 'Tiles' },
    { id: 'lighting', name: 'Lighting' },
    { id: 'glass', name: 'Glass Partitions' },
  ];
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('globe');
  private readonly loaderOverlay = viewChild.required<ElementRef<HTMLElement>>('loaderOverlay');
  private readonly loaderFill = viewChild.required<ElementRef<HTMLElement>>('loaderFill');
  private readonly loaderPercent = viewChild.required<ElementRef<HTMLElement>>('loaderPercent');
  private readonly animations: Animation[] = [];
  private readonly cleanup: (() => void)[] = [];
  private timeout?: ReturnType<typeof setTimeout>;
  private loaderTimeout?: ReturnType<typeof setTimeout>;
  private loaderAnimId = 0;
  private stopGlobe: () => void = () => {};
  private finished = false;

  constructor() {
    afterNextRender(() => this.start());
    this.destroyRef.onDestroy(() => this.dispose());
  }

  finish(): void {
    if (this.finished || this.destroyRef.destroyed) return;
    this.finished = true;
    const moveFocus = this.host.nativeElement.contains(document.activeElement);
    this.dispose();
    this.done.emit(moveFocus);
  }

  private start(): void {
    if (!window.matchMedia) { this.finish(); return; }
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) document.documentElement.dataset['effects'] = 'minimal';
    if (preference.matches || connection?.saveData || !this.host.nativeElement.animate) { this.finish(); return; }
    const exit = () => this.finish();
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') this.finish(); };
    const onPreference = () => { if (preference.matches) this.finish(); };
    const onVisibility = () => { if (document.hidden) this.finish(); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVisibility);
    preference.addEventListener('change', onPreference);
    window.addEventListener('resize', exit, { passive: true });
    this.cleanup.push(() => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVisibility);
      preference.removeEventListener('change', onPreference);
      window.removeEventListener('resize', exit);
    });
    this.timeout = setTimeout(exit, 10000);
    const images = [...this.host.nativeElement.querySelectorAll<HTMLImageElement>('.scene-base, .logo-part, .wordmark-part, .logo-full-lock, .text-uae, .text-tagline')];
    Promise.all(images.map(image => image.decode())).then(() => {
      if (this.finished || this.destroyRef.destroyed) return;
      this.play();
    }).catch(exit);
  }

  private play(): void {
    const root = this.host.nativeElement;
    const epoch = document.timeline.currentTime;
    const ease = 'cubic-bezier(.2,.75,.2,1)';
    const animate = (selector: string, frames: Keyframe[], timing: KeyframeAnimationOptions) => {
      const element = root.querySelector(selector)!;
      const animation = element.animate(frames, { fill: 'both', ...timing });
      animation.startTime = epoch;
      this.animations.push(animation);
      return animation;
    };
    const choreography = [
      { name: 'foundation', delay: 850, duration: 850, from: 'translate3d(0,35%,0) scale(.6)' },
      { name: 'architecture', delay: 1100, duration: 1200, from: 'translate3d(0,-35%,0) scale(.8)' },
      { name: 'silver-orbit', delay: 700, duration: 1500, from: 'translate3d(-35%,22%,0) rotate(-65deg) scale(1.3)' },
      { name: 'blue-orbit', delay: 850, duration: 1550, from: 'translate3d(35%,-18%,0) rotate(70deg) scale(1.3)' },
      { name: 'global', delay: 1800, duration: 800, from: 'translate3d(-10%,12%,0)' },
      { name: 'trading', delay: 1950, duration: 750, from: 'translate3d(10%,12%,0)' },
    ];
    for (const part of choreography) {
      const image = root.querySelector(`[data-logo-part="${part.name}"]`)!;
      animate(`[data-logo-part="${part.name}"]`, [{ opacity: 0, transform: part.from }, { opacity: 1, offset: .3 }, { opacity: 1, transform: 'none' }], { delay: part.delay, duration: part.duration, easing: ease });
    }
    animate('.logo-pieces', [{ opacity: 1 }, { opacity: 0 }], { delay: 2700, duration: 1 });
    animate('.wordmark-pieces', [{ opacity: 1 }, { opacity: 0 }], { delay: 2700, duration: 1 });
    animate('.symbol-lock', [{ opacity: 0 }, { opacity: 1 }], { delay: 2700, duration: 1 });
    animate('.wordmark-lock', [{ opacity: 0 }, { opacity: 1 }], { delay: 2700, duration: 1 });
    animate('.logo-sheen', [{ opacity: 0, transform: 'translateX(-110%)' }, { opacity: .5, offset: .45 }, { opacity: 0, transform: 'translateX(110%)' }], { delay: 2100, duration: 1100, easing: 'ease-in-out' });
    animate('.wordmark-sheen', [{ opacity: 0, transform: 'translateX(-110%)' }, { opacity: .5, offset: .45 }, { opacity: 0, transform: 'translateX(110%)' }], { delay: 2100, duration: 1100, easing: 'ease-in-out' });
    for (const [selector, delay] of [['.text-uae', 2020], ['.text-tagline', 2300]] as const) {
      animate(selector, [{ opacity: 0, transform: 'translateY(14px) scale(.97)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { delay, duration: 850, easing: 'cubic-bezier(.16,1,.3,1)' });
    }
    this.startLoader();
    try { this.stopGlobe = startShowroomGlobe(this.canvas().nativeElement); } catch { /* Static scene remains complete. */ }
    const cue = animate('.loader-overlay', [{ visibility: 'visible' }, { visibility: 'hidden' }], { duration: 4800 });
    cue.finished.then(() => {
      if (!this.finished) { this.revealingPage.set(true); this.revealing.emit(); }
    }).catch(() => {});
    const radius = Math.ceil(Math.hypot(innerWidth, innerHeight));
    const end = animate('.showroom-visual', [{ '--showroom-iris': '0px' }, { '--showroom-iris': `${radius}px` }], { delay: 4800, duration: 800, easing: 'cubic-bezier(.5,0,.25,1)' });
    animate('.enter-website', [{ opacity: 1 }, { opacity: 0 }], { delay: 4800, duration: 200 });
    end.finished.then(() => this.finish()).catch(() => {});
  }

  private startLoader(): void {
    const fill = this.loaderFill().nativeElement;
    const percent = this.loaderPercent().nativeElement;
    const overlay = this.loaderOverlay().nativeElement;
    const startTime = performance.now();
    const duration = 2900;
    const tick = (now: number) => {
      if (this.finished || this.destroyRef.destroyed) return;
      const raw = Math.min(1, (now - startTime) / duration);
      const eased = raw < 0.78 ? (raw / 0.78) * 0.82 : 0.82 + (1 - Math.pow(1 - (raw - 0.78) / 0.22, 2.2)) * 0.18;
      fill.style.width = `${(eased * 100).toFixed(2)}%`;
      percent.textContent = `${Math.min(100, Math.round(eased * 100))}%`;
      if (raw < 1) {
        this.loaderAnimId = requestAnimationFrame(tick);
      } else {
        fill.style.width = '100%';
        percent.textContent = '100%';
        this.loaderAnimId = 0;
        this.loaderTimeout = setTimeout(() => overlay.classList.add('done'), 650);
      }
    };
    this.loaderAnimId = requestAnimationFrame(tick);
  }

  private dispose(): void {
    clearTimeout(this.timeout);
    clearTimeout(this.loaderTimeout);
    cancelAnimationFrame(this.loaderAnimId);
    this.stopGlobe();
    this.animations.splice(0).forEach(animation => animation.cancel());
    this.cleanup.splice(0).forEach(dispose => dispose());
  }
}
