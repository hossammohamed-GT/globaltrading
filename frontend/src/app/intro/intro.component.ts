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

interface LogoTransitionPixel {
  x: number;
  y: number;
  red: number;
  green: number;
  blue: number;
  alpha: number;
}

interface LogoTransitionParticle extends LogoTransitionPixel {
  targetX: number;
  targetY: number;
  startX: number;
  startY: number;
  controlX: number;
  controlY: number;
  scatterX: number;
  scatterY: number;
  scatterControlX: number;
  scatterControlY: number;
  color: string;
  size: number;
  assembleDelay: number;
  assembleDuration: number;
  scatterDelay: number;
  scatterDuration: number;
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
  @ViewChild('homeTransitionCanvas', { static: true })
  private readonly homeTransitionCanvas!: ElementRef<HTMLCanvasElement>;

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

  private readonly homeTransitionBlackInMs = 320;
  private readonly homeTransitionAssemblyStartMs = 140;
  private readonly homeTransitionScatterStartMs = 2200;
  private readonly homeTransitionBackgroundFadeOutMs = 2920;
  private readonly homeTransitionTotalMs = 3820;
  private readonly transitionSampleWidth = 320;
  private readonly transitionSampleStep = 3;
  private homeTransitionFrameId: number | null = null;
  private homeTransitionFinishTimeoutId: number | null = null;
  private homeTransitionStartTime = 0;
  private homeTransitionLastFrame = 0;
  private homeTransitionContext: CanvasRenderingContext2D | null = null;
  private homeTransitionParticles: LogoTransitionParticle[] = [];
  private homeTransitionWidth = 0;
  private homeTransitionHeight = 0;
  private homeTransitionLowGraphics = false;
  private transitionSampledHeight = 0;
  private cachedTransitionPixels: LogoTransitionPixel[] | null = null;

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

    this.stopHomeTransition();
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

    const view = this.document.defaultView;
    if (view?.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.homeRevealing.set(false);
      this.finishTransition();
      return;
    }

    this.homeRevealing.set(true);
    if (!view) {
      this.finishTransition();
      return;
    }

    this.startHomeTransition(view);
  }

  private startHomeTransition(view: Window): void {
    const canvas = this.homeTransitionCanvas.nativeElement;

    try {
      const context = canvas.getContext('2d', {
        alpha: true,
        desynchronized: true,
        willReadFrequently: false,
      });
      if (!context) {
        this.skipHomeTransition();
        return;
      }

      this.homeTransitionContext = context;
      this.homeTransitionLowGraphics = this.isLowGraphicsMode(view);
      this.resizeHomeTransitionCanvas(view);
      this.homeTransitionParticles = this.createHomeTransitionParticles(view);
      if (this.homeTransitionParticles.length === 0) {
        this.skipHomeTransition();
        return;
      }

      this.homeTransitionStartTime = view.performance.now();
      this.homeTransitionLastFrame = 0;
      this.homeTransitionFinishTimeoutId = view.setTimeout(() => {
        this.homeTransitionFinishTimeoutId = null;
        if (!this.destroyed && this.homeTransitionContext) this.finishTransition();
      }, this.homeTransitionTotalMs + 120);
      this.homeTransitionFrameId = view.requestAnimationFrame(this.drawHomeTransitionFrame);
    } catch {
      this.skipHomeTransition();
    }
  }

  private getTransitionLogoPixels(image: HTMLImageElement): LogoTransitionPixel[] {
    if (this.cachedTransitionPixels) return this.cachedTransitionPixels;

    const naturalWidth = image.naturalWidth;
    const naturalHeight = image.naturalHeight;
    if (naturalWidth === 0 || naturalHeight === 0) return [];

    this.transitionSampledHeight = Math.max(
      100,
      Math.round(this.transitionSampleWidth * (naturalHeight / naturalWidth)),
    );

    const offscreen = this.document.createElement('canvas');
    offscreen.width = this.transitionSampleWidth;
    offscreen.height = this.transitionSampledHeight;
    const context = offscreen.getContext('2d', { willReadFrequently: true });
    if (!context) return [];

    try {
      context.drawImage(image, 0, 0, this.transitionSampleWidth, this.transitionSampledHeight);
      const imageData = context.getImageData(
        0,
        0,
        this.transitionSampleWidth,
        this.transitionSampledHeight,
      ).data;
      const pixels: LogoTransitionPixel[] = [];

      for (let y = 0; y < this.transitionSampledHeight; y += this.transitionSampleStep) {
        for (let x = 0; x < this.transitionSampleWidth; x += this.transitionSampleStep) {
          const index = (y * this.transitionSampleWidth + x) * 4;
          const alphaByte = imageData[index + 3];
          if (alphaByte < 32) continue;

          pixels.push({
            x,
            y,
            red: imageData[index],
            green: imageData[index + 1],
            blue: imageData[index + 2],
            alpha: alphaByte / 255,
          });
        }
      }

      this.cachedTransitionPixels = pixels;
      return pixels;
    } catch {
      return [];
    }
  }

  private createHomeTransitionParticles(view: Window): LogoTransitionParticle[] {
    const image = this.logoSourceImg.nativeElement;
    const pixels = this.getTransitionLogoPixels(image);
    if (pixels.length === 0) return [];

    const width = Math.max(1, view.innerWidth);
    const height = Math.max(1, view.innerHeight);
    const maxLogoWidth = Math.min(width * 0.82, 620);
    const maxLogoHeight = Math.min(height * 0.56, 520);
    const fitScale = Math.min(
      maxLogoWidth / this.transitionSampleWidth,
      maxLogoHeight / this.transitionSampledHeight,
    );
    const offsetX = (width - this.transitionSampleWidth * fitScale) * 0.5;
    const offsetY = (height - this.transitionSampledHeight * fitScale) * 0.5;
    const centerX = width * 0.5;
    const centerY = height * 0.5;
    const maxDimension = Math.max(width, height);
    const particleLimit = this.homeTransitionLowGraphics ? 3600 : 7200;
    const keepRatio = Math.min(1, particleLimit / pixels.length);
    const particles: LogoTransitionParticle[] = [];

    for (const pixel of pixels) {
      if (keepRatio < 1) {
        const hash = Math.abs(Math.sin(pixel.x * 127.1 + pixel.y * 311.7) * 43758.5453) % 1;
        if (hash > keepRatio) continue;
      }

      const targetX = offsetX + pixel.x * fitScale;
      const targetY = offsetY + pixel.y * fitScale;
      const startAngle = Math.random() * Math.PI * 2;
      const startDistance = maxDimension * (0.34 + Math.random() * 0.38);
      const startX = targetX + Math.cos(startAngle) * startDistance;
      const startY = targetY + Math.sin(startAngle) * startDistance;
      const assemblyCurve = (Math.random() - 0.5) * startDistance * 0.22;
      const startPerpendicularX = -Math.sin(startAngle);
      const startPerpendicularY = Math.cos(startAngle);
      const controlX = (startX + targetX) * 0.5 + startPerpendicularX * assemblyCurve;
      const controlY = (startY + targetY) * 0.5 + startPerpendicularY * assemblyCurve;
      const scatterAngle =
        Math.atan2(targetY - centerY, targetX - centerX) + (Math.random() - 0.5) * 0.85;
      const scatterDistance = maxDimension * (0.24 + Math.random() * 0.42);
      const scatterX = targetX + Math.cos(scatterAngle) * scatterDistance;
      const scatterY = targetY + Math.sin(scatterAngle) * scatterDistance;
      const scatterCurve = (Math.random() - 0.5) * scatterDistance * 0.16;
      const scatterPerpendicularX = -Math.sin(scatterAngle);
      const scatterPerpendicularY = Math.cos(scatterAngle);
      const scatterControlX = (targetX + scatterX) * 0.5 + scatterPerpendicularX * scatterCurve;
      const scatterControlY = (targetY + scatterY) * 0.5 + scatterPerpendicularY * scatterCurve;
      const red = Math.min(255, Math.round(pixel.red * 1.12));
      const green = Math.min(255, Math.round(pixel.green * 1.1));
      const blue = Math.min(255, Math.round(pixel.blue * 1.08));
      const sizeScale = Math.max(0.75, Math.min(1.5, fitScale));

      particles.push({
        ...pixel,
        targetX,
        targetY,
        startX,
        startY,
        controlX,
        controlY,
        scatterX,
        scatterY,
        scatterControlX,
        scatterControlY,
        red,
        green,
        blue,
        color: `rgb(${red}, ${green}, ${blue})`,
        size: (1.7 + Math.random() * 1.5) * sizeScale,
        assembleDelay: Math.random() * 0.34,
        assembleDuration: 0.98 + Math.random() * 0.32,
        scatterDelay: Math.random() * 0.36,
        scatterDuration: 0.82 + Math.random() * 0.34,
      });
    }

    return particles;
  }

  private resizeHomeTransitionCanvas(view: Window): void {
    const canvas = this.homeTransitionCanvas.nativeElement;
    const context = this.homeTransitionContext;
    if (!context) return;

    const width = Math.max(1, view.innerWidth);
    const height = Math.max(1, view.innerHeight);
    const maxPixels = this.homeTransitionLowGraphics ? 300_000 : 1_500_000;
    const pixelLimit = Math.sqrt(maxPixels / (width * height));
    const densityLimit = this.homeTransitionLowGraphics ? 1 : 1.25;
    const pixelRatio = Math.min(view.devicePixelRatio || 1, densityLimit, pixelLimit);

    this.homeTransitionWidth = width;
    this.homeTransitionHeight = height;
    canvas.width = Math.max(1, Math.round(width * pixelRatio));
    canvas.height = Math.max(1, Math.round(height * pixelRatio));
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  private readonly drawHomeTransitionFrame = (now: number): void => {
    const view = this.document.defaultView;
    const context = this.homeTransitionContext;
    if (this.destroyed || !view || !context) return;

    const frameInterval = this.homeTransitionLowGraphics ? 1000 / 24 : 1000 / 30;
    if (now - this.homeTransitionLastFrame < frameInterval) {
      this.homeTransitionFrameId = view.requestAnimationFrame(this.drawHomeTransitionFrame);
      return;
    }
    this.homeTransitionLastFrame = now;

    if (
      view.innerWidth !== this.homeTransitionWidth ||
      view.innerHeight !== this.homeTransitionHeight
    ) {
      try {
        this.homeTransitionLowGraphics = this.isLowGraphicsMode(view);
        this.resizeHomeTransitionCanvas(view);
        this.homeTransitionParticles = this.createHomeTransitionParticles(view);
      } catch {
        this.skipHomeTransition();
        return;
      }
    }

    const elapsed = now - this.homeTransitionStartTime;
    if (elapsed >= this.homeTransitionTotalMs) {
      this.homeTransitionFrameId = null;
      this.finishTransition();
      return;
    }

    try {
      this.paintHomeTransition(elapsed);
    } catch {
      this.skipHomeTransition();
      return;
    }

    this.homeTransitionFrameId = view.requestAnimationFrame(this.drawHomeTransitionFrame);
  };

  private paintHomeTransition(elapsedMs: number): void {
    const context = this.homeTransitionContext;
    if (!context) return;

    context.clearRect(0, 0, this.homeTransitionWidth, this.homeTransitionHeight);

    const backgroundFadeIn = this.smoothStep(0, this.homeTransitionBlackInMs, elapsedMs);
    const backgroundFadeOut =
      1 -
      this.smoothStep(
        this.homeTransitionBackgroundFadeOutMs,
        this.homeTransitionTotalMs,
        elapsedMs,
      );
    const backgroundAlpha = backgroundFadeIn * backgroundFadeOut;
    if (backgroundAlpha > 0.001) {
      context.globalAlpha = backgroundAlpha;
      context.fillStyle = '#000';
      context.fillRect(0, 0, this.homeTransitionWidth, this.homeTransitionHeight);
    }

    context.globalAlpha = 1;
    for (const particle of this.homeTransitionParticles) {
      const assemblyProgress =
        (elapsedMs - this.homeTransitionAssemblyStartMs - particle.assembleDelay * 1000) /
        (particle.assembleDuration * 1000);
      if (assemblyProgress <= 0) continue;

      let x = particle.targetX;
      let y = particle.targetY;
      let alpha = particle.alpha;
      let size = particle.size;

      if (assemblyProgress < 1) {
        const progress = this.clamp(assemblyProgress, 0, 1);
        const eased = this.easeOutCubic(progress);
        const inverse = 1 - eased;
        x =
          inverse * inverse * particle.startX +
          2 * inverse * eased * particle.controlX +
          eased * eased * particle.targetX;
        y =
          inverse * inverse * particle.startY +
          2 * inverse * eased * particle.controlY +
          eased * eased * particle.targetY;
        alpha *= this.clamp(progress * 2.8, 0, 1);
      }

      const scatterProgress =
        (elapsedMs - this.homeTransitionScatterStartMs - particle.scatterDelay * 1000) /
        (particle.scatterDuration * 1000);
      if (scatterProgress > 0) {
        const progress = this.clamp(scatterProgress, 0, 1);
        const eased = this.easeInCubic(progress);
        const inverse = 1 - eased;
        x =
          inverse * inverse * particle.targetX +
          2 * inverse * eased * particle.scatterControlX +
          eased * eased * particle.scatterX;
        y =
          inverse * inverse * particle.targetY +
          2 * inverse * eased * particle.scatterControlY +
          eased * eased * particle.scatterY;
        alpha *= 1 - this.smoothStep(0.08, 1, progress);
        size *= 1 + progress * 0.48;
      }

      if (alpha <= 0.012) continue;
      context.globalAlpha = alpha;
      context.fillStyle = particle.color;
      context.fillRect(x - size * 0.5, y - size * 0.5, size, size);
    }
    context.globalAlpha = 1;
  }

  private easeOutCubic(value: number): number {
    return 1 - Math.pow(1 - value, 3);
  }

  private easeInCubic(value: number): number {
    return value * value * value;
  }

  private smoothStep(edge0: number, edge1: number, value: number): number {
    const t = this.clamp((value - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }

  private isLowGraphicsMode(view: Window): boolean {
    const navigatorHints = view.navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };

    return (
      view.matchMedia('(max-width: 680px)').matches ||
      (navigatorHints.hardwareConcurrency || 8) <= 4 ||
      (navigatorHints.deviceMemory ?? 8) <= 4 ||
      navigatorHints.connection?.saveData === true
    );
  }

  private skipHomeTransition(): void {
    this.stopHomeTransition();
    this.homeRevealing.set(false);
    if (this.destroyed) return;

    this.timelineTimeoutIds.push(this.schedule(() => this.finishTransition(), 1120));
  }

  private stopHomeTransition(): void {
    const view = this.document.defaultView;
    if (this.homeTransitionFrameId !== null) {
      view?.cancelAnimationFrame(this.homeTransitionFrameId);
    }
    this.homeTransitionFrameId = null;

    if (view && this.homeTransitionFinishTimeoutId !== null) {
      view.clearTimeout(this.homeTransitionFinishTimeoutId);
    }
    this.homeTransitionFinishTimeoutId = null;

    try {
      const canvas = this.homeTransitionCanvas.nativeElement;
      const context = this.homeTransitionContext;
      if (context) {
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.clearRect(0, 0, canvas.width, canvas.height);
      }
    } catch {
      // The transition canvas is only a visual enhancement.
    }

    this.homeTransitionContext = null;
    this.homeTransitionParticles = [];
    this.homeTransitionWidth = 0;
    this.homeTransitionHeight = 0;
  }

  private finishTransition(): void {
    this.stopHomeTransition();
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
