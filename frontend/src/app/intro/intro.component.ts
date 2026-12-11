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

interface MatrixUniforms {
  resolution: WebGLUniformLocation | null;
  time: WebGLUniformLocation | null;
  grid: WebGLUniformLocation | null;
  dotSize: WebGLUniformLocation | null;
  fieldIn: WebGLUniformLocation | null;
  reveal: WebGLUniformLocation | null;
  fade: WebGLUniformLocation | null;
  pulse: WebGLUniformLocation | null;
}

const matrixVertexShader = `
  attribute vec2 a_position;
  varying vec2 v_uv;

  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const matrixFragmentShader = `
  precision mediump float;
  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_grid;
  uniform float u_dot_size;
  uniform float u_field_in;
  uniform float u_reveal;
  uniform float u_fade;
  uniform float u_pulse;

  void main() {
    vec2 pixel = v_uv * u_resolution;
    vec2 cellIndex = floor(pixel / u_grid);
    vec2 cellCenter = (cellIndex + 0.5) * u_grid;
    vec2 cellOffset = pixel - cellCenter;
    vec2 cellUv = cellCenter / u_resolution;
    float distanceSquared = dot(cellOffset, cellOffset);
    float radius = length((cellUv - 0.5) * 2.0) * 0.70710678;
    float organic = sin(cellUv.x * 8.0 + cellUv.y * 5.0 + u_time * 1.4) * 0.035;
    float waveDistance = radius + organic;
    float front = -0.13 + u_reveal * 1.31;
    float cellReveal = smoothstep(waveDistance - 0.075, waveDistance + 0.12, front);
    float apertureRadius = u_grid * (0.14 + cellReveal * 0.67);
    float apertureInner = max(0.0, apertureRadius - u_dot_size * 0.4);
    float apertureOuter = apertureRadius + u_dot_size * 0.4;
    float aperture = 1.0 - smoothstep(
      apertureInner * apertureInner,
      apertureOuter * apertureOuter,
      distanceSquared
    );
    float veilAlpha = 0.84 * (1.0 - cellReveal * aperture);

    float edge = 1.0 - smoothstep(0.0, 0.19, abs(front - waveDistance));
    float dotSizeSquared = u_dot_size * u_dot_size;
    float core = 1.0 - smoothstep(dotSizeSquared * 0.2025, dotSizeSquared * 1.3225, distanceSquared);
    float halo = 1.0 - smoothstep(dotSizeSquared * 0.7225, dotSizeSquared * 5.76, distanceSquared);
    float dotAlpha = clamp(
      (core * 0.76 + halo * 0.18) * (0.38 + u_pulse * 0.32 + edge * 0.4) * u_field_in * u_fade,
      0.0,
      0.94
    );

    float colorPhase = fract(cellUv.x * 0.68 + cellUv.y * 0.31);
    vec3 dotColor = mix(
      vec3(0.2, 0.86, 1.0),
      vec3(0.54, 0.48, 1.0),
      smoothstep(0.02, 0.3, colorPhase)
    );
    dotColor = mix(dotColor, vec3(1.0, 0.39, 0.68), smoothstep(0.32, 0.62, colorPhase));
    dotColor = mix(dotColor, vec3(1.0, 0.78, 0.44), smoothstep(0.64, 0.94, colorPhase));

    float bandPosition = fract(u_time * 0.17) * 1.35 - 0.18;
    float sheen = (1.0 - smoothstep(0.02, 0.16, abs(v_uv.x - bandPosition))) * u_field_in * u_fade;
    float alpha = dotAlpha + veilAlpha * (1.0 - dotAlpha);
    vec3 dark = vec3(0.007, 0.013, 0.024);
    vec3 color = (
      dotColor * dotAlpha + dark * veilAlpha * (1.0 - dotAlpha)
    ) / max(alpha, 0.001);
    color += (dotColor * 0.16 + vec3(0.04, 0.11, 0.16) * sheen) * edge * 0.16;
    gl_FragColor = vec4(color, alpha);
  }
`;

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

  private readonly homeTransitionPreparationMs = 640;
  private readonly homeTransitionMatrixMs = 1380;
  private readonly homeTransitionRevealMs = 1740;
  private readonly homeTransitionIntegrationMs = 720;
  private readonly homeTransitionTotalMs = 4480;
  private homeTransitionFrameId: number | null = null;
  private homeTransitionFinishTimeoutId: number | null = null;
  private homeTransitionStartTime = 0;
  private homeTransitionLastFrame = 0;
  private homeTransitionGl: WebGLRenderingContext | null = null;
  private homeTransitionProgram: WebGLProgram | null = null;
  private homeTransitionBuffer: WebGLBuffer | null = null;
  private homeTransitionUniforms: MatrixUniforms | null = null;
  private homeTransitionWidth = 0;
  private homeTransitionHeight = 0;
  private homeTransitionDpr = 1;
  private homeTransitionGrid = 12;
  private homeTransitionLowGraphics = false;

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
      const gl = canvas.getContext('webgl', {
        alpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
        premultipliedAlpha: false,
        preserveDrawingBuffer: false,
      });
      if (!gl) {
        this.skipHomeTransition();
        return;
      }

      this.homeTransitionGl = gl;
      this.homeTransitionLowGraphics = this.isLowGraphicsMode(view);
      this.homeTransitionProgram = this.createMatrixProgram(gl);
      this.homeTransitionBuffer = gl.createBuffer();
      if (!this.homeTransitionProgram || !this.homeTransitionBuffer) {
        throw new Error('Unable to create the dot-matrix renderer.');
      }

      gl.useProgram(this.homeTransitionProgram);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.homeTransitionBuffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW,
      );
      const position = gl.getAttribLocation(this.homeTransitionProgram, 'a_position');
      if (position < 0) throw new Error('Unable to bind the dot-matrix vertex data.');
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.CULL_FACE);
      // The fragment shader already composites the dots and veil. Keep its straight-alpha
      // output intact so the browser composites it with the homepage exactly once.
      gl.disable(gl.BLEND);
      gl.clearColor(0, 0, 0, 0);

      this.homeTransitionUniforms = {
        resolution: gl.getUniformLocation(this.homeTransitionProgram, 'u_resolution'),
        time: gl.getUniformLocation(this.homeTransitionProgram, 'u_time'),
        grid: gl.getUniformLocation(this.homeTransitionProgram, 'u_grid'),
        dotSize: gl.getUniformLocation(this.homeTransitionProgram, 'u_dot_size'),
        fieldIn: gl.getUniformLocation(this.homeTransitionProgram, 'u_field_in'),
        reveal: gl.getUniformLocation(this.homeTransitionProgram, 'u_reveal'),
        fade: gl.getUniformLocation(this.homeTransitionProgram, 'u_fade'),
        pulse: gl.getUniformLocation(this.homeTransitionProgram, 'u_pulse'),
      };

      this.resizeHomeTransitionCanvas(view);
      this.homeTransitionStartTime = view.performance.now();
      this.homeTransitionLastFrame = 0;
      this.homeTransitionFinishTimeoutId = view.setTimeout(() => {
        this.homeTransitionFinishTimeoutId = null;
        if (!this.destroyed && this.homeTransitionGl) this.finishTransition();
      }, this.homeTransitionTotalMs);
      this.homeTransitionFrameId = view.requestAnimationFrame(this.drawHomeTransitionFrame);
    } catch {
      this.skipHomeTransition();
    }
  }

  private createMatrixProgram(gl: WebGLRenderingContext): WebGLProgram {
    const vertexShader = this.compileMatrixShader(gl, gl.VERTEX_SHADER, matrixVertexShader);
    let fragmentShader: WebGLShader | null = null;
    let program: WebGLProgram | null = null;

    try {
      fragmentShader = this.compileMatrixShader(gl, gl.FRAGMENT_SHADER, matrixFragmentShader);
      program = gl.createProgram();
      if (!program) throw new Error('Unable to create the dot-matrix shader program.');

      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const message = gl.getProgramInfoLog(program) ?? 'Dot-matrix shader linking failed.';
        throw new Error(message);
      }

      return program;
    } catch (error) {
      if (program) gl.deleteProgram(program);
      throw error;
    } finally {
      gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
    }
  }

  private compileMatrixShader(
    gl: WebGLRenderingContext,
    type: number,
    source: string,
  ): WebGLShader {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Unable to create a dot-matrix shader.');

    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader) ?? 'Dot-matrix shader compilation failed.';
      gl.deleteShader(shader);
      throw new Error(message);
    }

    return shader;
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

  private resizeHomeTransitionCanvas(view: Window): void {
    const canvas = this.homeTransitionCanvas.nativeElement;
    const gl = this.homeTransitionGl;
    const uniforms = this.homeTransitionUniforms;
    if (!gl) return;

    const width = Math.max(1, view.innerWidth);
    const height = Math.max(1, view.innerHeight);
    const maxPixels = this.homeTransitionLowGraphics ? 300_000 : 1_500_000;
    const pixelLimit = Math.sqrt(maxPixels / (width * height));
    const densityLimit = this.homeTransitionLowGraphics ? 1 : 1.25;
    const pixelRatio = Math.min(view.devicePixelRatio || 1, densityLimit, pixelLimit);

    this.homeTransitionWidth = width;
    this.homeTransitionHeight = height;
    this.homeTransitionDpr = pixelRatio;
    canvas.width = Math.max(1, Math.round(width * pixelRatio));
    canvas.height = Math.max(1, Math.round(height * pixelRatio));
    gl.viewport(0, 0, canvas.width, canvas.height);

    const maxDots = this.homeTransitionLowGraphics ? 2200 : 6200;
    const minimumSpacing = this.homeTransitionLowGraphics ? 13.5 : 10.5;
    this.homeTransitionGrid = Math.max(minimumSpacing, Math.sqrt((width * height) / maxDots));

    if (uniforms) {
      gl.useProgram(this.homeTransitionProgram);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    }
  }

  private readonly drawHomeTransitionFrame = (now: number): void => {
    const view = this.document.defaultView;
    const gl = this.homeTransitionGl;
    if (this.destroyed || !view || !gl) return;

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
        this.resizeHomeTransitionCanvas(view);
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
      this.paintHomeTransition(gl, elapsed);
    } catch {
      this.skipHomeTransition();
      return;
    }

    this.homeTransitionFrameId = view.requestAnimationFrame(this.drawHomeTransitionFrame);
  };

  private paintHomeTransition(gl: WebGLRenderingContext, elapsedMs: number): void {
    const program = this.homeTransitionProgram;
    const uniforms = this.homeTransitionUniforms;
    if (!program || !uniforms) return;

    const revealStartMs = this.homeTransitionPreparationMs + this.homeTransitionMatrixMs;
    const revealEndMs = revealStartMs + this.homeTransitionRevealMs;
    const revealProgress = this.clamp(
      (elapsedMs - revealStartMs) / this.homeTransitionRevealMs,
      0,
      1,
    );
    const integrationProgress = this.smoothStep(
      revealEndMs,
      revealEndMs + this.homeTransitionIntegrationMs,
      elapsedMs,
    );

    gl.useProgram(program);
    gl.viewport(
      0,
      0,
      this.homeTransitionCanvas.nativeElement.width,
      this.homeTransitionCanvas.nativeElement.height,
    );
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uniforms.time, elapsedMs / 1000);
    gl.uniform1f(uniforms.grid, this.homeTransitionGrid * this.homeTransitionDpr);
    gl.uniform1f(uniforms.dotSize, 1.9 * this.homeTransitionDpr);
    gl.uniform1f(uniforms.fieldIn, this.smoothStep(0, 420, elapsedMs));
    gl.uniform1f(uniforms.reveal, revealProgress);
    gl.uniform1f(uniforms.fade, 1 - integrationProgress);
    gl.uniform1f(uniforms.pulse, 0.5 + 0.5 * Math.sin((elapsedMs / 1000) * 3.2));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  private smoothStep(edge0: number, edge1: number, value: number): number {
    const t = this.clamp((value - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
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

    const gl = this.homeTransitionGl;
    try {
      if (gl) {
        if (this.homeTransitionBuffer) gl.deleteBuffer(this.homeTransitionBuffer);
        if (this.homeTransitionProgram) gl.deleteProgram(this.homeTransitionProgram);
      }
    } catch {
      // The transition canvas is only a visual enhancement.
    }

    this.homeTransitionGl = null;
    this.homeTransitionProgram = null;
    this.homeTransitionBuffer = null;
    this.homeTransitionUniforms = null;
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
