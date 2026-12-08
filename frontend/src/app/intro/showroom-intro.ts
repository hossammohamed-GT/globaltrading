import { Component, DestroyRef, ElementRef, afterNextRender, inject, output, signal, viewChild } from '@angular/core';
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
  protected readonly pieces = [1, 2, 3, 4, 5];
  protected readonly divisions = [
    { id: 'sanitary', name: 'Sanitary Ware', path: 'M12 4h13v5H13v11h16c0 9-5 12-11 12l-2 4h-7l3-6c-4-3-6-8-6-13h6V4Zm1 20h13M8 13h7' },
    { id: 'tiles', name: 'Tiles', path: 'm5 13 15-8 15 8-15 8-15-8Zm0 8 15 8 15-8M5 29l15 8 15-8' },
    { id: 'lighting', name: 'Lighting', path: 'M20 3v8M8 28h24c-1-10-5-15-12-15S9 18 8 28Zm9 3a3 3 0 0 0 6 0M6 28h28M18 7h4' },
    { id: 'glass', name: 'Glass Partitions', path: 'm6 6 14-3 14 3v29l-14 3-14-3V6Zm14-3v35M15 20v3m10-5v3' },
  ];
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('globe');
  private readonly animations: Animation[] = [];
  private readonly cleanup: (() => void)[] = [];
  private timeout?: ReturnType<typeof setTimeout>;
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
    this.timeout = setTimeout(exit, 8000);
    // The scene and unified mark are critical; incomplete decorative pieces may skip safely.
    const images = [...this.host.nativeElement.querySelectorAll<HTMLImageElement>('.scene-base, .logo-layer')];
    Promise.all(images.map(image => image.decode())).then(() => {
      if (this.finished || this.destroyRef.destroyed) return;
      this.play();
    }).catch(exit);
  }

  private play(): void {
    const root = this.host.nativeElement;
    const epoch = document.timeline.currentTime;
    const ease = 'cubic-bezier(.16,1,.3,1)';
    const animate = (selector: string, frames: Keyframe[], timing: KeyframeAnimationOptions) => {
      const element = root.querySelector(selector)!;
      const animation = element.animate(frames, { fill: 'both', ...timing });
      animation.startTime = epoch;
      this.animations.push(animation);
      return animation;
    };
    const starts = [
      'translate(-11%,-20%) scale(.8)', 'translate(11%,-18%) scale(.8)',
      'translate(-18%,10%) rotate(-14deg) scale(.86)', 'translate(18%,-8%) rotate(15deg) scale(.86)',
      'translate(14%,18%) rotate(12deg) scale(.82)',
    ];
    this.pieces.forEach((piece, index) => animate(`.logo-piece-${piece}`, [
      { opacity: 0, transform: starts[index] }, { opacity: 1, offset: .35 }, { opacity: 1, transform: 'none' },
    ], { delay: 200 + index * 220, duration: 1050, easing: ease }));
    animate('.logo-full-lock', [{ opacity: 0 }, { opacity: 1 }], { delay: 2200, duration: 1 });
    animate('.logo-pieces', [{ opacity: 1 }, { opacity: 0 }], { delay: 2200, duration: 1 });
    for (const [selector, delay] of [['.text-title', 1700], ['.text-uae', 2020], ['.text-tagline', 2300]] as const) {
      animate(selector, [{ opacity: 0, transform: 'translateY(14px) scale(.97)' }, { opacity: 1, transform: 'none' }], { delay, duration: 850, easing: ease });
    }
    animate('.logo-sheen', [{ opacity: 0, transform: 'translateX(-100%)' }, { opacity: .45, offset: .45 }, { opacity: 0, transform: 'translateX(100%)' }], { delay: 2200, duration: 1000, easing: 'ease-in-out' });
    animate('.loader-fill', [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 2900, easing: 'cubic-bezier(.2,.5,.3,1)' });
    animate('.loader-overlay', [{ opacity: 1 }, { opacity: 0 }], { delay: 3550, duration: 550 });
    // Decorative globe motion is bounded to this intro's lifetime and capped at 30 fps.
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

  private dispose(): void {
    clearTimeout(this.timeout);
    this.stopGlobe();
    this.animations.splice(0).forEach(animation => animation.cancel());
    this.cleanup.splice(0).forEach(dispose => dispose());
  }
}
