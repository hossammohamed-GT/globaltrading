import { Component, DestroyRef, ElementRef, afterNextRender, inject, output, viewChild } from '@angular/core';
import { Theme } from '../core/theme';
import { LOGO_PARTS } from './logo-assembly';

@Component({
  selector: 'app-logo-intro',
  templateUrl: './logo-intro.html',
  styleUrls: ['./logo-intro.css', './logo-intro-responsive.css'],
})
export class LogoIntro {
  readonly done = output<boolean>();
  protected readonly theme = inject(Theme);
  protected readonly parts = LOGO_PARTS;
  private readonly mark = viewChild.required<ElementRef<HTMLImageElement>>('mark');
  private readonly veil = viewChild.required<ElementRef<HTMLElement>>('veil');
  private readonly pieces = viewChild.required<ElementRef<HTMLElement>>('pieces');
  private readonly artwork = viewChild.required<ElementRef<HTMLElement>>('artwork');
  private readonly plinth = viewChild.required<ElementRef<HTMLElement>>('plinth');
  private readonly lens = viewChild.required<ElementRef<HTMLElement>>('lens');
  private readonly setting = viewChild.required<ElementRef<HTMLElement>>('setting');
  private readonly signature = viewChild.required<ElementRef<HTMLElement>>('signature');
  private readonly sheen = viewChild.required<ElementRef<HTMLElement>>('sheen');
  private readonly reflection = viewChild.required<ElementRef<HTMLElement>>('reflection');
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
      if (!this.finished && !this.destroyRef.destroyed) this.play();
    }).catch(exit);
  }

  private play(): void {
    const epoch = document.timeline.currentTime;
    const ease = 'cubic-bezier(.18,.78,.18,1)';
    const animate = (element: Element, frames: Keyframe[], timing: KeyframeAnimationOptions) => {
      const animation = element.animate(frames, { fill: 'both', ...timing });
      animation.startTime = epoch;
      this.animations.push(animation);
      return animation;
    };
    animate(this.setting().nativeElement, [{ transform: 'scale(1.045)' }, { transform: 'scale(1)' }], { duration: 5600, easing: 'cubic-bezier(.15,.5,.3,1)' });
    animate(this.lens().nativeElement, [{ opacity: .3, transform: 'translateX(-3%)' }, { opacity: 1, transform: 'none' }], { duration: 1300, easing: ease });
    animate(this.plinth().nativeElement, [{ opacity: 0, transform: 'translateY(18px) scale(.97)' }, { opacity: 1, transform: 'none' }], { delay: 160, duration: 1100, easing: ease });
    const choreography = [
      { name: 'foundation', delay: 450, duration: 850, from: 'translate3d(0,14%,0) scale(.84)' },
      { name: 'architecture', delay: 650, duration: 1250, from: 'translate3d(0,-15%,0) scale(.92)' },
      { name: 'silver-orbit', delay: 1000, duration: 1350, from: 'translate3d(-23%,8%,0) rotate(-16deg) scale(.93)' },
      { name: 'blue-orbit', delay: 1400, duration: 1300, from: 'translate3d(19%,-9%,0) rotate(18deg) scale(1.08)' },
      { name: 'global', delay: 2100, duration: 800, from: 'translate3d(-6%,7%,0)' },
      { name: 'trading', delay: 2250, duration: 800, from: 'translate3d(6%,7%,0)' },
    ];
    for (const part of choreography) {
      const image = this.artwork().nativeElement.querySelector(`[data-logo-part="${part.name}"]`)!;
      animate(image, [{ opacity: 0, transform: part.from }, { opacity: 1, offset: .4 }, { opacity: 1, transform: 'none' }], { delay: part.delay, duration: part.duration, easing: ease });
    }
    // The original source replaces the aligned layers without a double-alpha crossfade.
    animate(this.pieces().nativeElement, [{ opacity: 1 }, { opacity: 0 }], { delay: 3200, duration: 1 });
    animate(this.mark().nativeElement, [{ opacity: 0 }, { opacity: 1 }], { delay: 3200, duration: 1 });
    animate(this.sheen().nativeElement, [{ opacity: 0, transform: 'translateX(-110%)' }, { opacity: .6, offset: .4 }, { opacity: 0, transform: 'translateX(110%)' }], { delay: 3100, duration: 1050, easing: 'ease-in-out' });
    animate(this.reflection().nativeElement, [{ opacity: 0, transform: 'translateX(-100%) rotate(-25deg)' }, { opacity: .45, offset: .4 }, { opacity: 0, transform: 'translateX(130%) rotate(-25deg)' }], { delay: 2600, duration: 1500, easing: 'ease-in-out' });
    animate(this.signature().nativeElement, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { delay: 2850, duration: 950, easing: ease });
    const reveal = animate(this.veil().nativeElement, [{ opacity: 1, offset: 0 }, { opacity: 1, offset: .86 }, { opacity: 0 }], { duration: 5600, easing: 'linear' });
    reveal.finished.then(() => this.finish()).catch(() => {});
  }

  private dispose(): void {
    clearTimeout(this.timeout);
    this.animations.splice(0).forEach(animation => animation.cancel());
    this.cleanup.splice(0).forEach(dispose => dispose());
  }
}
