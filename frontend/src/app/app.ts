import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  inject,
} from '@angular/core';
import { LogoAssemblyAnimator } from './logo-assembly';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('loaderStage', { static: true })
  private readonly loaderStage!: ElementRef<HTMLElement>;
  @ViewChild('completionPulse', { static: true })
  private readonly completionPulse!: ElementRef<HTMLElement>;
  @ViewChild('logoLockFlare', { static: true })
  private readonly logoLockFlare!: ElementRef<HTMLElement>;
  @ViewChild('logoAssemblyCanvas', { static: true })
  private readonly logoAssemblyCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('logoFinalWrap', { static: true })
  private readonly logoFinalWrap!: ElementRef<HTMLElement>;
  @ViewChild('logoSourceImg', { static: true })
  private readonly logoSourceImg!: ElementRef<HTMLImageElement>;
  @ViewChild('brandTitle', { static: true })
  private readonly brandTitle!: ElementRef<HTMLElement>;
  @ViewChild('brandSubtitleRow', { static: true })
  private readonly brandSubtitleRow!: ElementRef<HTMLElement>;
  @ViewChild('finalScreen', { static: true })
  private readonly finalScreen!: ElementRef<HTMLElement>;
  @ViewChild('replayBtn', { static: true })
  private readonly replayButton!: ElementRef<HTMLButtonElement>;

  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly zone = inject(NgZone);
  private readonly logoAnimator = new LogoAssemblyAnimator();
  private finishTimeoutId: number | null = null;
  private revealTimerIds: number[] = [];
  private removeWindowLoadListener: (() => void) | null = null;
  private destroyed = false;

  private readonly onLogoImageLoad = (): void => this.runLogoAssembly();

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const view = this.document.defaultView;
    if (!view) return;

    const startOnLoad = (): void =>
      this.zone.runOutsideAngular(() => this.startExperience());

    if (this.document.readyState === 'complete') {
      startOnLoad();
      return;
    }

    view.addEventListener('load', startOnLoad, { once: true });
    this.removeWindowLoadListener = () =>
      view.removeEventListener('load', startOnLoad);
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.removeWindowLoadListener?.();
    this.clearAllTimers();

    if (isPlatformBrowser(this.platformId)) {
      this.logoSourceImg.nativeElement.removeEventListener(
        'load',
        this.onLogoImageLoad,
      );
    }
  }

  replay(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.zone.runOutsideAngular(() => this.startExperience());
  }

  private startExperience(): void {
    if (this.destroyed || !isPlatformBrowser(this.platformId)) return;

    const view = this.document.defaultView;
    if (!view) return;

    this.clearAllTimers();

    this.document.body.classList.remove('loaded');
    this.loaderStage.nativeElement.classList.remove('is-hidden', 'is-exiting');
    this.finalScreen.nativeElement.classList.remove('is-visible');
    this.replayButton.nativeElement.classList.remove('visible');
    this.completionPulse.nativeElement.classList.remove('active');
    this.brandTitle.nativeElement.classList.remove('revealed');
    this.brandSubtitleRow.nativeElement.classList.remove('revealed');

    this.revealTimerIds.push(
      view.setTimeout(() => {
        this.brandTitle.nativeElement.classList.add('revealed');
        this.brandSubtitleRow.nativeElement.classList.add('revealed');
      }, 720),
    );
    this.revealTimerIds.push(
      view.setTimeout(() => this.completeLoading(), 6200),
    );

    const logoImage = this.logoSourceImg.nativeElement;
    if (logoImage.complete && logoImage.naturalWidth > 0) {
      this.runLogoAssembly();
    } else {
      logoImage.addEventListener('load', this.onLogoImageLoad, { once: true });
    }
  }

  private runLogoAssembly(): void {
    this.logoAnimator.play(
      this.logoSourceImg.nativeElement,
      this.logoAssemblyCanvas.nativeElement,
      this.logoFinalWrap.nativeElement,
      this.logoLockFlare.nativeElement,
    );
  }

  private completeLoading(): void {
    const view = this.document.defaultView;
    if (!view || this.destroyed) return;

    this.completionPulse.nativeElement.classList.add('active');
    this.finishTimeoutId = view.setTimeout(() => {
      this.finishTimeoutId = null;
      this.document.body.classList.add('loaded');
      this.loaderStage.nativeElement.classList.add('is-exiting');

      this.revealTimerIds.push(
        view.setTimeout(() => {
          this.finalScreen.nativeElement.classList.add('is-visible');
          this.replayButton.nativeElement.classList.add('visible');
        }, 420),
      );
      this.revealTimerIds.push(
        view.setTimeout(() => {
          this.loaderStage.nativeElement.classList.add('is-hidden');
        }, 1200),
      );
    }, 400);
  }

  private clearAllTimers(): void {
    this.logoAnimator.cancel(this.logoAssemblyCanvas?.nativeElement);

    const view = this.document.defaultView;
    if (!view) return;

    if (this.finishTimeoutId !== null) {
      view.clearTimeout(this.finishTimeoutId);
      this.finishTimeoutId = null;
    }
    for (const timerId of this.revealTimerIds) view.clearTimeout(timerId);
    this.revealTimerIds = [];
  }
}
