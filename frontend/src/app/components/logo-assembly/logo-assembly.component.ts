import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  NgZone,
  OnChanges,
  OnDestroy,
  PLATFORM_ID,
  SimpleChanges,
  ViewChild,
  inject,
} from '@angular/core';
import { LogoAssemblyAnimator } from './logo-assembly.animator';

@Component({
  selector: '[appLogoAssembly]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './logo-assembly.component.html',
})
export class LogoAssemblyComponent
  implements AfterViewInit, OnChanges, OnDestroy
{
  @Input() animationRun = 0;

  @ViewChild('logoLockFlare', { static: true })
  private readonly logoLockFlare!: ElementRef<HTMLElement>;
  @ViewChild('logoAssemblyCanvas', { static: true })
  private readonly logoAssemblyCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('logoFinalWrap', { static: true })
  private readonly logoFinalWrap!: ElementRef<HTMLElement>;
  @ViewChild('logoSourceImg', { static: true })
  private readonly logoSourceImg!: ElementRef<HTMLImageElement>;

  private readonly platformId = inject(PLATFORM_ID);
  private readonly zone = inject(NgZone);
  private readonly animator = new LogoAssemblyAnimator();
  private viewInitialized = false;

  private readonly onImageLoad = (): void => this.playAnimation();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['animationRun'] && this.viewInitialized) {
      this.startAnimation();
    }
  }

  ngAfterViewInit(): void {
    this.viewInitialized = true;
    if (this.animationRun > 0) this.startAnimation();
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.zone.runOutsideAngular(() => {
      this.logoSourceImg.nativeElement.removeEventListener(
        'load',
        this.onImageLoad,
      );
      this.animator.cancel(this.logoAssemblyCanvas.nativeElement);
    });
  }

  private startAnimation(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.zone.runOutsideAngular(() => {
      const image = this.logoSourceImg.nativeElement;
      const canvas = this.logoAssemblyCanvas.nativeElement;

      image.removeEventListener('load', this.onImageLoad);

      if (image.complete && image.naturalWidth > 0) {
        this.playAnimation();
        return;
      }

      this.animator.cancel(canvas);
      canvas.classList.remove('faded');
      this.logoFinalWrap.nativeElement.classList.remove('visible');
      this.logoLockFlare.nativeElement.classList.remove('burst');
      image.addEventListener('load', this.onImageLoad, { once: true });
    });
  }

  private playAnimation(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.zone.runOutsideAngular(() => {
      this.animator.play(
        this.logoSourceImg.nativeElement,
        this.logoAssemblyCanvas.nativeElement,
        this.logoFinalWrap.nativeElement,
        this.logoLockFlare.nativeElement,
      );
    });
  }
}
