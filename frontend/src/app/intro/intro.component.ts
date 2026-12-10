import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  inject,
  signal,
} from '@angular/core';

interface LogoShard {
  targetX: number;
  targetY: number;
  startX: number;
  startY: number;
  controlX: number;
  controlY: number;
  red: number;
  green: number;
  blue: number;
  alpha: number;
  size: number;
  delay: number;
  duration: number;
  spin: number;
  sparkTint: boolean;
}

interface AssemblySpark {
  angle: number;
  radius: number;
  targetX: number;
  targetY: number;
  delay: number;
  duration: number;
  size: number;
}

@Component({
  selector: 'app-intro',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './intro.component.html',
  styleUrl: './intro.component.css',
})
export class IntroComponent implements AfterViewInit, OnDestroy {
  readonly completionActive = signal(false);
  readonly isExiting = signal(false);
  readonly stageHidden = signal(false);
  readonly homeVisible = signal(false);
  readonly homeRevealing = signal(false);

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
  private readonly sampleWidth = 180;
  private readonly sampleStep = 4;
  private readonly frameInterval = 1000 / 30;
  private cachedShards: LogoShard[] | null = null;
  private sampledHeight = 0;
  private animationFrameId: number | null = null;
  private animationGeneration = 0;
  private timelineTimeoutIds: number[] = [];
  private destroyed = false;

  private readonly onLogoImageLoad = (): void => {
    this.removeLogoImageListeners();
    this.runLogoAssembly();
  };

  private readonly onLogoImageError = (): void => {
    this.removeLogoImageListeners();
    this.logoSourceImg.nativeElement.hidden = true;
    this.revealLogoFallback();
  };

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.startExperience();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.clearTimers();

    if (!isPlatformBrowser(this.platformId)) return;

    this.removeLogoImageListeners();
    this.cancelLogoAnimation(this.logoAssemblyCanvas.nativeElement);
  }

  private startExperience(): void {
    if (this.destroyed || !isPlatformBrowser(this.platformId)) return;

    const view = this.document.defaultView;
    if (!view) return;

    this.clearTimers();
    this.completionActive.set(false);
    this.isExiting.set(false);
    this.stageHidden.set(false);
    this.homeVisible.set(false);
    this.homeRevealing.set(false);

    const image = this.logoSourceImg.nativeElement;
    image.hidden = false;
    this.removeLogoImageListeners();

    if (image.complete) {
      if (image.naturalWidth > 0) {
        this.runLogoAssembly();
      } else {
        this.onLogoImageError();
      }
    } else {
      image.addEventListener('load', this.onLogoImageLoad, { once: true });
      image.addEventListener('error', this.onLogoImageError, { once: true });
    }

    // Start the composition as soon as its view exists. Do not block on the
    // large background image, fonts, or the browser's window-level load event.
    this.timelineTimeoutIds.push(this.schedule(() => this.completeLoading(), 6200));
  }

  private runLogoAssembly(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const view = this.document.defaultView;
    if (!view) {
      this.revealLogoFallback();
      return;
    }

    if (view.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.revealLogoFallback();
      return;
    }

    try {
      this.playLogoAssembly();
    } catch {
      // Canvas is an enhancement; the source image remains the fallback.
      this.revealLogoFallback();
    }
  }

  private playLogoAssembly(): void {
    const view = this.document.defaultView;
    const image = this.logoSourceImg.nativeElement;
    const canvas = this.logoAssemblyCanvas.nativeElement;
    const logoWrap = this.logoFinalWrap.nativeElement;
    const logoLockFlare = this.logoLockFlare.nativeElement;
    if (!view || image.naturalWidth === 0) {
      this.revealLogoFallback();
      return;
    }

    this.cancelLogoAnimation(canvas);
    canvas.classList.remove('faded');
    logoWrap.classList.add('is-assembling');
    logoWrap.classList.remove('visible');
    logoLockFlare.classList.remove('burst');

    const shards = this.getShards(image);
    if (shards.length === 0) {
      this.revealLogoFallback();
      return;
    }

    const canvasRect = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(view.devicePixelRatio || 1, 2);
    const width = Math.max(220, Math.floor(canvasRect.width));
    const height = Math.max(190, Math.floor(canvasRect.height));
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;

    const context = canvas.getContext('2d');
    if (!context) {
      this.revealLogoFallback();
      return;
    }

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const logoRect = logoWrap.getBoundingClientRect();
    const fitScale = Math.min(
      (logoRect.width || width * 0.62) / this.sampleWidth,
      (logoRect.height || height * 0.62) / this.sampledHeight,
    );
    const offsetX = (width - this.sampleWidth * fitScale) * 0.5;
    const offsetY = (height - this.sampledHeight * fitScale) * 0.5;
    const sparks = this.createSparks(offsetX, offsetY, fitScale);
    const startTime = view.performance.now();
    const generation = this.animationGeneration;
    let locked = false;
    let lastDrawTime = 0;

    const frame = (now: number): void => {
      if (generation !== this.animationGeneration || this.destroyed) return;

      if (now - lastDrawTime < this.frameInterval) {
        this.animationFrameId = view.requestAnimationFrame(frame);
        return;
      }
      lastDrawTime = now;

      const elapsed = (now - startTime) / 1000;
      try {
        context.clearRect(0, 0, width, height);
        this.drawSparks(context, sparks, elapsed);
        this.drawShards(context, shards, elapsed, fitScale, offsetX, offsetY);
        this.drawSweep(context, elapsed, fitScale, offsetX, offsetY);
      } catch {
        this.revealLogoFallback();
        return;
      }

      if (!locked && elapsed >= 2.1) {
        locked = true;
        logoLockFlare.classList.add('burst');
        logoWrap.classList.add('visible');
      }

      if (elapsed < 2.95) {
        this.animationFrameId = view.requestAnimationFrame(frame);
        return;
      }

      this.animationFrameId = null;
      canvas.classList.add('faded');
      context.clearRect(0, 0, width, height);
      this.finishLogoAssembly();
    };

    this.animationFrameId = view.requestAnimationFrame(frame);
  }

  private cancelLogoAnimation(canvas?: HTMLCanvasElement): void {
    this.animationGeneration += 1;
    const view = this.document.defaultView;
    if (this.animationFrameId !== null) {
      view?.cancelAnimationFrame(this.animationFrameId);
    }
    this.animationFrameId = null;

    try {
      const context = canvas?.getContext('2d');
      if (canvas && context) context.clearRect(0, 0, canvas.width, canvas.height);
    } catch {
      // Preserve the HTML logo if the browser cannot provide a canvas context.
    }
  }

  private getShards(image: HTMLImageElement): LogoShard[] {
    if (this.cachedShards) return this.cachedShards;

    const offscreen = this.document.createElement('canvas');
    const naturalWidth = image.naturalWidth || 560;
    const naturalHeight = image.naturalHeight || 464;
    this.sampledHeight = Math.max(
      100,
      Math.round(this.sampleWidth * (naturalHeight / naturalWidth)),
    );
    offscreen.width = this.sampleWidth;
    offscreen.height = this.sampledHeight;

    const context = offscreen.getContext('2d', { willReadFrequently: true });
    if (!context) return [];

    context.drawImage(image, 0, 0, this.sampleWidth, this.sampledHeight);
    const imageData = context.getImageData(0, 0, this.sampleWidth, this.sampledHeight).data;
    const centerX = this.sampleWidth * 0.5;
    const centerY = this.sampledHeight * 0.5;
    const shards: LogoShard[] = [];

    for (let y = 0; y < this.sampledHeight; y += this.sampleStep) {
      for (let x = 0; x < this.sampleWidth; x += this.sampleStep) {
        const index = (y * this.sampleWidth + x) * 4;
        const alphaByte = imageData[index + 3];
        if (alphaByte < 40) continue;

        const normalizedY = y / this.sampledHeight;
        const normalizedX = x / this.sampleWidth;
        const isTowerRegion = normalizedY < 0.6 && normalizedX > 0.16 && normalizedX < 0.68;
        const angle = Math.atan2(y - centerY, x - centerX);
        const distance = Math.hypot(x - centerX, y - centerY);
        let startX: number;
        let startY: number;
        let delay: number;
        let duration: number;

        if (isTowerRegion) {
          const spread = 62 + Math.random() * 110;
          startX = x + Math.cos(angle + 0.55) * spread * 0.7;
          startY = y - 82 - Math.random() * 90;
          delay = 0.38 + (1 - normalizedY) * 0.58 + Math.random() * 0.16;
          duration = 1.02 + Math.random() * 0.34;
        } else {
          const swirlAngle = angle - 1.35 - Math.random() * 0.55;
          const radius = distance + 105 + Math.random() * 125;
          startX = centerX + Math.cos(swirlAngle) * radius;
          startY = centerY + Math.sin(swirlAngle) * radius;
          delay = 0.05 + normalizedX * 0.45 + Math.random() * 0.2;
          duration = 1.12 + Math.random() * 0.36;
        }

        shards.push({
          targetX: x,
          targetY: y,
          startX,
          startY,
          controlX: (x + startX) * 0.5 + (Math.random() - 0.5) * 60,
          controlY: (y + startY) * 0.5 + (Math.random() - 0.5) * 52,
          red: Math.min(255, Math.round(imageData[index] * 1.12)),
          green: Math.min(255, Math.round(imageData[index + 1] * 1.12)),
          blue: Math.min(255, Math.round(imageData[index + 2] * 1.14)),
          alpha: alphaByte / 255,
          size: this.sampleStep + 0.75,
          delay,
          duration,
          spin: (Math.random() - 0.5) * 3.6,
          sparkTint: Math.random() < 0.34,
        });
      }
    }

    this.cachedShards = shards;
    return shards;
  }

  private createSparks(offsetX: number, offsetY: number, fitScale: number): AssemblySpark[] {
    return Array.from({ length: 56 }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 110 + Math.random() * 130,
      targetX: offsetX + (0.2 + Math.random() * 0.6) * this.sampleWidth * fitScale,
      targetY: offsetY + (0.2 + Math.random() * 0.6) * this.sampledHeight * fitScale,
      delay: Math.random() * 0.6,
      duration: 1.15 + Math.random() * 0.85,
      size: 1.2 + Math.random() * 2.0,
    }));
  }

  private drawSparks(
    context: CanvasRenderingContext2D,
    sparks: AssemblySpark[],
    elapsed: number,
  ): void {
    for (const spark of sparks) {
      const progress = (elapsed - spark.delay) / spark.duration;
      if (progress <= 0 || progress >= 1) continue;

      const eased = this.easeOutQuint(progress);
      const radius = spark.radius * (1 - eased);
      const angle = spark.angle + eased * 2.4;
      const x = spark.targetX + Math.cos(angle) * radius;
      const y = spark.targetY + Math.sin(angle) * radius;
      const alpha = Math.sin(progress * Math.PI) * 0.92;

      context.beginPath();
      context.arc(x, y, spark.size * (1 - eased * 0.45), 0, Math.PI * 2);
      context.fillStyle = `rgba(255, 224, 145, ${alpha.toFixed(3)})`;
      context.fill();
    }
  }

  private drawShards(
    context: CanvasRenderingContext2D,
    shards: LogoShard[],
    elapsed: number,
    fitScale: number,
    offsetX: number,
    offsetY: number,
  ): void {
    for (const shard of shards) {
      const rawProgress = (elapsed - shard.delay) / shard.duration;
      if (rawProgress <= 0) continue;

      const progress = Math.min(1, rawProgress);
      const eased = this.easeOutQuint(progress);
      const inverse = 1 - eased;
      const localX =
        inverse * inverse * shard.startX +
        2 * inverse * eased * shard.controlX +
        eased * eased * shard.targetX;
      const localY =
        inverse * inverse * shard.startY +
        2 * inverse * eased * shard.controlY +
        eased * eased * shard.targetY;
      const x = offsetX + localX * fitScale;
      const y = offsetY + localY * fitScale;
      const size = shard.size * fitScale * (1 + inverse * 0.65);
      const glowMix = Math.pow(inverse, 1.5);
      const red = Math.round(
        shard.red + (255 - shard.red) * glowMix * (shard.sparkTint ? 0.95 : 0.45),
      );
      const green = Math.round(
        shard.green + (225 - shard.green) * glowMix * (shard.sparkTint ? 0.85 : 0.42),
      );
      const blue = Math.round(
        shard.blue + (155 - shard.blue) * glowMix * (shard.sparkTint ? 0.65 : 0.38),
      );
      const alpha = Math.min(1, shard.alpha * Math.min(1, progress * 2.4));

      context.fillStyle = `rgba(${red},${green},${blue},${alpha.toFixed(3)})`;
      if (inverse > 0.04) {
        context.save();
        context.translate(x, y);
        context.rotate(shard.spin * inverse);
        context.fillRect(-size * 0.5, -size * 0.5, size, size);
        context.restore();
      } else {
        context.fillRect(x - size * 0.5, y - size * 0.5, size, size);
      }
    }
  }

  private drawSweep(
    context: CanvasRenderingContext2D,
    elapsed: number,
    fitScale: number,
    offsetX: number,
    offsetY: number,
  ): void {
    if (elapsed <= 1.8 || elapsed >= 2.75) return;

    const progress = (elapsed - 1.8) / 0.95;
    const sweepX = offsetX - 60 + progress * (this.sampleWidth * fitScale + 140);
    context.save();
    context.globalCompositeOperation = 'source-atop';

    const gradient = context.createLinearGradient(
      sweepX - 38,
      offsetY,
      sweepX + 38,
      offsetY + this.sampledHeight * fitScale,
    );
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
    gradient.addColorStop(0.5, 'rgba(255, 245, 210, 0.88)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    context.fillStyle = gradient;
    context.fillRect(offsetX, offsetY, this.sampleWidth * fitScale, this.sampledHeight * fitScale);
    context.restore();
  }

  private easeOutQuint(value: number): number {
    return 1 - Math.pow(1 - value, 5);
  }

  private finishLogoAssembly(): void {
    this.logoFinalWrap.nativeElement.classList.remove('is-assembling');
    this.logoFinalWrap.nativeElement.classList.add('visible');
  }

  private revealLogoFallback(): void {
    this.cancelLogoAnimation(this.logoAssemblyCanvas.nativeElement);
    this.logoAssemblyCanvas.nativeElement.classList.add('faded');
    this.logoFinalWrap.nativeElement.classList.remove('is-assembling');
    this.logoFinalWrap.nativeElement.classList.add('visible');
    this.logoLockFlare.nativeElement.classList.remove('burst');
  }

  private removeLogoImageListeners(): void {
    const image = this.logoSourceImg.nativeElement;
    image.removeEventListener('load', this.onLogoImageLoad);
    image.removeEventListener('error', this.onLogoImageError);
  }

  private completeLoading(): void {
    if (this.destroyed || this.homeVisible()) return;

    this.completionActive.set(true);
    this.timelineTimeoutIds.push(this.schedule(() => this.beginHomeTransition(), 400));
  }

  private beginHomeTransition(): void {
    if (this.destroyed) return;

    this.isExiting.set(true);
    this.homeVisible.set(true);
    this.homeRevealing.set(true);
    const reducedMotion =
      this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? false;

    this.timelineTimeoutIds.push(
      this.schedule(() => this.finishTransition(), reducedMotion ? 180 : 1500),
    );
  }

  private finishTransition(): void {
    this.stageHidden.set(true);
    this.homeRevealing.set(false);
  }

  private schedule(callback: () => void, delay: number): number {
    const view = this.document.defaultView;
    if (!view) return -1;

    return view.setTimeout(() => {
      if (!this.destroyed) callback();
    }, delay);
  }

  private clearTimers(): void {
    const view = this.document.defaultView;
    if (!view) return;

    for (const timeoutId of this.timelineTimeoutIds) {
      view.clearTimeout(timeoutId);
    }
    this.timelineTimeoutIds = [];
  }
}
