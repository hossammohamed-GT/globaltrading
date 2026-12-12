interface Point {
  readonly x: number;
  readonly y: number;
}

interface LightSegment {
  readonly startX: number;
  readonly startY: number;
  readonly endX: number;
  readonly endY: number;
  readonly centerX: number;
  readonly centerY: number;
}

const REFERENCE_WIDTH = 1600;
const REFERENCE_HEIGHT = 487;
const SEGMENT_SPACING = 16;

const LED_POLYLINES: readonly (readonly Point[])[] = [
  [
    { x: 542, y: 487 },
    { x: 668, y: 280 },
    { x: 856, y: 280 },
  ],
  [
    { x: 742, y: 487 },
    { x: 908, y: 206 },
    { x: 1016, y: 206 },
  ],
  [
    { x: 910, y: 366 },
    { x: 1090, y: 74 },
    { x: 1425, y: 76 },
    { x: 1508, y: 192 },
    { x: 1416, y: 362 },
  ],
  [
    { x: 910, y: 366 },
    { x: 944, y: 422 },
    { x: 1380, y: 422 },
  ],
  [
    { x: 1380, y: 400 },
    { x: 1330, y: 487 },
  ],
  [
    { x: 0, y: 126 },
    { x: 140, y: 174 },
    { x: 300, y: 204 },
    { x: 470, y: 194 },
    { x: 660, y: 158 },
    { x: 860, y: 112 },
    { x: 1080, y: 62 },
    { x: 1320, y: 32 },
    { x: 1500, y: 28 },
    { x: 1600, y: 34 },
  ],
];

export class FeaturedProductsLightingRenderer {
  private readonly stage: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D | null;
  private readonly segments = this.buildSegments();
  private readonly scrollContainer: HTMLElement | null;
  private readonly prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    .matches;

  private resizeObserver: ResizeObserver | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private frameId: number | null = null;
  private width = 0;
  private height = 0;
  private pixelRatio = 1;
  private mouseX = -1000;
  private mouseY = -1000;
  private pointerClientX = -10000;
  private pointerClientY = -10000;
  private pointerTracked = false;
  private smoothX = -1000;
  private smoothY = -1000;
  private hoverStrength = 0;
  private targetStrength = 0;
  private time = 0;
  private lastFrameTime = 0;
  private cachedBounds: DOMRect;
  private stageVisible = true;
  private destroyed = false;

  constructor(stage: HTMLElement, canvas: HTMLCanvasElement) {
    this.stage = stage;
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
    this.cachedBounds = stage.getBoundingClientRect();
    this.scrollContainer = stage.closest<HTMLElement>('.home-screen');
  }

  start(): void {
    if (!this.context) return;

    this.resizeObserver = new ResizeObserver(this.handleResize);
    this.resizeObserver.observe(this.stage);
    window.addEventListener('resize', this.handleViewportChange, { passive: true });
    this.scrollContainer?.addEventListener('scroll', this.updateBounds, { passive: true });
    window.addEventListener('scroll', this.updateBounds, { passive: true });
    // The visual layers intentionally ignore pointer events; track the pointer globally.
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    window.addEventListener('blur', this.handlePointerLeave);

    if ('IntersectionObserver' in window) {
      this.stageVisible = false;
      this.intersectionObserver = new IntersectionObserver(([entry]) => {
        this.setStageVisibility(entry?.isIntersecting ?? false);
      });
      this.intersectionObserver.observe(this.stage);
    }

    this.handleResize();
    this.updateBounds();

    if (this.prefersReducedMotion) {
      this.drawLighting(this.context);
      return;
    }

    if (this.stageVisible) this.frameId = window.requestAnimationFrame(this.render);
  }

  destroy(): void {
    this.destroyed = true;
    if (this.frameId !== null) window.cancelAnimationFrame(this.frameId);
    this.frameId = null;
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    this.resizeObserver = null;
    this.intersectionObserver = null;
    window.removeEventListener('resize', this.handleViewportChange);
    window.removeEventListener('scroll', this.updateBounds);
    this.scrollContainer?.removeEventListener('scroll', this.updateBounds);
    window.removeEventListener('pointermove', this.handlePointerMove);
    window.removeEventListener('blur', this.handlePointerLeave);
    this.context?.clearRect(0, 0, this.width, this.height);
  }

  private buildSegments(): LightSegment[] {
    const segments: LightSegment[] = [];

    for (const polyline of LED_POLYLINES) {
      for (let pointIndex = 0; pointIndex < polyline.length - 1; pointIndex += 1) {
        const start = polyline[pointIndex];
        const end = polyline[pointIndex + 1];
        const distance = Math.hypot(end.x - start.x, end.y - start.y);
        const steps = Math.max(2, Math.ceil(distance / SEGMENT_SPACING));

        for (let step = 0; step < steps; step += 1) {
          const startProgress = step / steps;
          const endProgress = (step + 1) / steps;
          const startX = start.x + (end.x - start.x) * startProgress;
          const startY = start.y + (end.y - start.y) * startProgress;
          const endX = start.x + (end.x - start.x) * endProgress;
          const endY = start.y + (end.y - start.y) * endProgress;
          segments.push({
            startX,
            startY,
            endX,
            endY,
            centerX: (startX + endX) * 0.5,
            centerY: (startY + endY) * 0.5,
          });
        }
      }
    }

    return segments;
  }

  private readonly handleResize = (): void => {
    const context = this.context;
    if (!context) return;

    this.width = Math.max(1, this.stage.clientWidth || window.innerWidth);
    this.height = Math.max(1, this.stage.clientHeight || 400);
    const maxPixelRatio = window.matchMedia('(max-width: 680px)').matches ? 1 : 1.25;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, maxPixelRatio);
    this.canvas.width = Math.round(this.width * this.pixelRatio);
    this.canvas.height = Math.round(this.height * this.pixelRatio);
    context.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
    this.updateBounds();
    if (this.prefersReducedMotion) this.drawLighting(context);
  };

  private readonly handleViewportChange = (): void => {
    this.handleResize();
    this.updateBounds();
  };

  private readonly updateBounds = (): void => {
    this.cachedBounds = this.stage.getBoundingClientRect();
    if (this.pointerTracked) this.updatePointerTarget();
  };

  private readonly handlePointerMove = (event: PointerEvent): void => {
    this.pointerClientX = event.clientX;
    this.pointerClientY = event.clientY;
    this.pointerTracked = true;
    this.updatePointerTarget();
  };

  private readonly updatePointerTarget = (): void => {
    const width = Math.max(this.cachedBounds.width, 1);
    const height = Math.max(this.cachedBounds.height, 1);
    this.mouseX = ((this.pointerClientX - this.cachedBounds.left) / width) * REFERENCE_WIDTH;
    this.mouseY = ((this.pointerClientY - this.cachedBounds.top) / height) * REFERENCE_HEIGHT;
    this.targetStrength =
      this.mouseY > -50 &&
      this.mouseY < REFERENCE_HEIGHT + 40 &&
      this.mouseX >= 0 &&
      this.mouseX <= REFERENCE_WIDTH
        ? 1
        : 0;

    if (this.prefersReducedMotion) {
      this.smoothX = this.mouseX;
      this.smoothY = this.mouseY;
      this.hoverStrength = this.targetStrength;
      if (this.context) this.drawLighting(this.context);
    }
  };

  private readonly handlePointerLeave = (): void => {
    this.pointerTracked = false;
    this.targetStrength = 0;
    if (!this.prefersReducedMotion) return;

    this.hoverStrength = 0;
    if (this.context) this.drawLighting(this.context);
  };

  private setStageVisibility(isVisible: boolean): void {
    if (this.stageVisible === isVisible) return;
    this.stageVisible = isVisible;

    if (!isVisible) {
      if (this.frameId !== null) window.cancelAnimationFrame(this.frameId);
      this.frameId = null;
      this.lastFrameTime = 0;
      return;
    }

    if (!this.prefersReducedMotion) {
      this.lastFrameTime = 0;
      this.frameId = window.requestAnimationFrame(this.render);
    }
  }

  private readonly render = (now: number): void => {
    const context = this.context;
    if (this.destroyed || !context || !this.stageVisible) return;

    const elapsed = this.lastFrameTime === 0 ? 0 : now - this.lastFrameTime;
    if (this.lastFrameTime === 0 || elapsed >= 1000 / 30) {
      const deltaFrames = this.lastFrameTime === 0 ? 1 : Math.min(elapsed / (1000 / 60), 3);
      const hoverEase = 1 - Math.pow(1 - 0.075, deltaFrames);
      const pointerEase = 1 - Math.pow(1 - 0.11, deltaFrames);
      this.lastFrameTime = now;
      this.time += 0.018 * deltaFrames;
      this.hoverStrength += (this.targetStrength - this.hoverStrength) * hoverEase;
      if (this.smoothX < -500) {
        this.smoothX = this.mouseX;
        this.smoothY = this.mouseY;
      }
      this.smoothX += (this.mouseX - this.smoothX) * pointerEase;
      this.smoothY += (this.mouseY - this.smoothY) * pointerEase;
      this.drawLighting(context);
    }

    this.frameId = window.requestAnimationFrame(this.render);
  };

  private drawLighting(context: CanvasRenderingContext2D): void {
    context.clearRect(0, 0, this.width, this.height);

    const scaleX = this.width / REFERENCE_WIDTH;
    const scaleY = this.height / REFERENCE_HEIGHT;
    const breathing = 0.88 + 0.12 * Math.sin(this.time * 1.15);
    let minimumDistance = Number.POSITIVE_INFINITY;

    context.lineCap = 'round';
    context.lineJoin = 'round';

    for (const segment of this.segments) {
      const deltaX = segment.centerX - this.smoothX;
      const deltaY = segment.centerY - this.smoothY;
      const distance = Math.hypot(deltaX, deltaY);
      minimumDistance = Math.min(minimumDistance, distance);

      const proximity = this.hoverStrength * Math.exp(-(distance * distance) / (155 * 155));
      const ambient = 0.055 * breathing;
      const startX = segment.startX * scaleX;
      const startY = segment.startY * scaleY;
      const endX = segment.endX * scaleX;
      const endY = segment.endY * scaleY;

      if (proximity > 0.015 || ambient > 0.02) {
        context.beginPath();
        context.moveTo(startX, startY);
        context.lineTo(endX, endY);
        context.strokeStyle = `rgba(255, 206, 128, ${(ambient * 0.45 + proximity * 0.24).toFixed(3)})`;
        context.lineWidth = (7 + proximity * 16) * scaleX;
        context.stroke();

        context.beginPath();
        context.moveTo(startX, startY);
        context.lineTo(endX, endY);
        context.strokeStyle = `rgba(255, 224, 158, ${(ambient * 0.8 + proximity * 0.48).toFixed(3)})`;
        context.lineWidth = (2.2 + proximity * 4.5) * scaleX;
        context.stroke();
      }

      if (proximity > 0.08) {
        context.beginPath();
        context.moveTo(startX, startY);
        context.lineTo(endX, endY);
        context.strokeStyle = `rgba(255, 248, 230, ${(proximity * 0.72).toFixed(3)})`;
        context.lineWidth = (1.1 + proximity * 1.4) * scaleX;
        context.stroke();
      }
    }

    if (this.hoverStrength > 0.02 && minimumDistance < 190) {
      this.drawLightSpill(context, scaleX, scaleY, minimumDistance);
    }
  }

  private drawLightSpill(
    context: CanvasRenderingContext2D,
    scaleX: number,
    scaleY: number,
    minimumDistance: number,
  ): void {
    const spill = this.hoverStrength * Math.exp(-(minimumDistance * minimumDistance) / (165 * 165));
    const centerX = this.smoothX * scaleX;
    const centerY = this.smoothY * scaleY;
    const radius = 145 * scaleX;
    const gradient = context.createRadialGradient(centerX, centerY, 4, centerX, centerY, radius);
    gradient.addColorStop(0, `rgba(255, 232, 178, ${(0.2 * spill).toFixed(3)})`);
    gradient.addColorStop(0.5, `rgba(255, 204, 118, ${(0.08 * spill).toFixed(3)})`);
    gradient.addColorStop(1, 'rgba(255, 204, 118, 0)');
    context.fillStyle = gradient;
    context.beginPath();
    context.arc(centerX, centerY, radius, 0, Math.PI * 2);
    context.fill();
  }
}
