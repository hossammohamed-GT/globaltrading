import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  NgZone,
  OnDestroy,
  Output,
  PLATFORM_ID,
  Renderer2,
  ViewChild,
  inject,
} from '@angular/core';
import { IntroLogoAnimator } from './intro-logo-animator';

@Component({
  selector: 'app-intro',
  standalone: true,
  templateUrl: './intro.component.html',
})
export class IntroComponent implements AfterViewInit, OnDestroy {
  @Output() readonly homeReveal = new EventEmitter<void>();
  @Output() readonly completed = new EventEmitter<void>();

  brandRevealed = false;
  completionActive = false;
  stageExiting = false;
  isExiting = false;

  @ViewChild('logoLockFlare', { static: true })
  private readonly logoLockFlare!: ElementRef<HTMLElement>;
  @ViewChild('logoAssemblyCanvas', { static: true })
  private readonly logoAssemblyCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('logoFinalWrap', { static: true })
  private readonly logoFinalWrap!: ElementRef<HTMLElement>;
  @ViewChild('logoSourceImg', { static: true })
  private readonly logoSourceImg!: ElementRef<HTMLImageElement>;
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly renderer = inject(Renderer2);
  private readonly zone = inject(NgZone);
  private readonly logoAnimator = new IntroLogoAnimator();
  private startupTimeoutId: number | null = null;
  private finishTimeoutId: number | null = null;
  private exitTimeoutId: number | null = null;
  private timelineTimeoutIds: number[] = [];
  private removeWindowLoadListener: (() => void) | null = null;
  private destroyed = false;

  private readonly onLogoImageLoad = (): void => this.runLogoAssembly();

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const view = this.document.defaultView;
    if (!view) return;

    const startOnLoad = (): void => this.startExperience();

    if (this.document.readyState === 'complete') {
      this.startupTimeoutId = this.zone.runOutsideAngular(() =>
        view.setTimeout(() => {
          this.startupTimeoutId = null;
          startOnLoad();
        }, 0),
      );
      return;
    }

    this.zone.runOutsideAngular(() =>
      view.addEventListener('load', startOnLoad, { once: true }),
    );
    this.removeWindowLoadListener = () =>
      view.removeEventListener('load', startOnLoad);
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.removeWindowLoadListener?.();
    this.clearTimers();

    if (!isPlatformBrowser(this.platformId)) return;

    this.zone.runOutsideAngular(() => {
      this.logoSourceImg.nativeElement.removeEventListener(
        'load',
        this.onLogoImageLoad,
      );
      this.logoAnimator.cancel(this.logoAssemblyCanvas.nativeElement);
    });
  }

  private startExperience(): void {
    if (this.destroyed || !isPlatformBrowser(this.platformId)) return;
    if (!this.document.defaultView) return;

    this.clearTimers();
    this.zone.run(() => {
      this.renderer.removeClass(this.document.body, 'loaded');
      this.brandRevealed = false;
      this.completionActive = false;
      this.stageExiting = false;
      this.isExiting = false;
    });

    const image = this.logoSourceImg.nativeElement;
    image.removeEventListener('load', this.onLogoImageLoad);
    if (image.complete && image.naturalWidth > 0) {
      this.runLogoAssembly();
    } else {
      this.zone.runOutsideAngular(() =>
        image.addEventListener('load', this.onLogoImageLoad, { once: true }),
      );
    }

    this.timelineTimeoutIds.push(
      this.schedule(() => {
        this.brandRevealed = true;
      }, 720),
    );
    this.timelineTimeoutIds.push(
      this.schedule(() => this.completeLoading(), 6200),
    );
  }

  private runLogoAssembly(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.zone.runOutsideAngular(() => {
      this.logoAnimator.play(
        this.logoSourceImg.nativeElement,
        this.logoAssemblyCanvas.nativeElement,
        this.logoFinalWrap.nativeElement,
        this.logoLockFlare.nativeElement,
      );
    });
  }

  private completeLoading(): void {
    if (this.destroyed) return;

    this.completionActive = true;
    this.finishTimeoutId = this.schedule(
      () => this.beginHomeTransition(),
      400,
    );
  }

  private beginHomeTransition(): void {
    this.finishTimeoutId = null;
    this.renderer.addClass(this.document.body, 'loaded');
    this.stageExiting = true;
    this.isExiting = true;
    this.homeReveal.emit();
    const reducedMotion =
      this.document.defaultView?.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches ?? false;
    this.exitTimeoutId = this.schedule(
      () => this.finishTransition(),
      reducedMotion ? 180 : 1500,
    );
  }

  private finishTransition(): void {
    this.exitTimeoutId = null;
    this.renderer.removeClass(this.document.body, 'loaded');
    this.completed.emit();
  }

  private schedule(callback: () => void, delay: number): number {
    const view = this.document.defaultView;
    if (!view) return -1;

    return this.zone.runOutsideAngular(() =>
      view.setTimeout(() => {
        if (!this.destroyed) this.zone.run(callback);
      }, delay),
    );
  }

  private clearTimers(): void {
    const view = this.document.defaultView;
    if (!view) return;

    if (this.startupTimeoutId !== null) {
      view.clearTimeout(this.startupTimeoutId);
      this.startupTimeoutId = null;
    }
    if (this.finishTimeoutId !== null) {
      view.clearTimeout(this.finishTimeoutId);
      this.finishTimeoutId = null;
    }
    if (this.exitTimeoutId !== null) {
      view.clearTimeout(this.exitTimeoutId);
      this.exitTimeoutId = null;
    }
    for (const timerId of this.timelineTimeoutIds) {
      view.clearTimeout(timerId);
    }
    this.timelineTimeoutIds = [];
  }
}
