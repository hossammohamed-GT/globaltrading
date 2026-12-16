type Point = readonly [number, number];
type MonoIndex = 0 | 1 | 2 | 3 | null;

interface LightRing {
  x: number;
  y: number;
  rx: number;
  ry: number;
}

interface LightMote {
  x: number;
  y: number;
  radius: number;
  velocity: number;
  phase: number;
}

const REFERENCE_WIDTH = 1600;
const REFERENCE_HEIGHT = 900;

const MONOLITH_POLYGONS: readonly (readonly Point[])[] = [
  [
    [42, 842],
    [54, 424],
    [142, 276],
    [376, 178],
    [402, 560],
    [398, 842],
  ],
  [
    [426, 842],
    [426, 436],
    [438, 250],
    [534, 178],
    [778, 294],
    [790, 622],
    [790, 842],
  ],
  [
    [810, 842],
    [810, 418],
    [822, 188],
    [1192, 192],
    [1188, 842],
  ],
  [
    [1210, 842],
    [1210, 428],
    [1252, 212],
    [1574, 188],
    [1580, 842],
  ],
];

const MONOLITH_EDGES: readonly (readonly (readonly Point[])[])[] = [
  [
    [
      [58, 424],
      [398, 636],
      [398, 842],
    ],
    [
      [58, 424],
      [46, 738],
      [150, 842],
      [398, 842],
    ],
  ],
  [
    [
      [426, 436],
      [622, 514],
      [652, 578],
      [790, 636],
      [790, 842],
    ],
    [
      [438, 250],
      [534, 178],
      [708, 254],
    ],
    [
      [654, 376],
      [778, 294],
      [778, 616],
    ],
    [
      [426, 842],
      [790, 842],
    ],
  ],
  [
    [
      [810, 418],
      [1188, 636],
      [1188, 842],
    ],
    [
      [810, 748],
      [910, 842],
      [1188, 842],
    ],
  ],
  [
    [
      [1210, 428],
      [1578, 628],
      [1578, 842],
    ],
    [
      [1210, 428],
      [1210, 842],
      [1578, 842],
    ],
  ],
];

const LIGHT_RINGS: readonly LightRing[] = [
  { x: 1054, y: 274, rx: 78, ry: 20 },
  { x: 970, y: 342, rx: 100, ry: 26 },
  { x: 1054, y: 386, rx: 58, ry: 14 },
];

export class CollectionsHoverRenderer {
  private readonly context: CanvasRenderingContext2D | null;
  private readonly hoverAmounts = [0, 0, 0, 0];
  private readonly sweepPositions = [-0.4, -0.4, 0, -0.4];
  private readonly lightMotes: LightMote[] = [];
  private resizeObserver: ResizeObserver | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private animationFrameId: number | null = null;
  private activeIndex: MonoIndex = null;
  private width = 0;
  private height = 0;
  private pixelRatio = 1;
  private elapsed = 0;
  private inViewport = false;
  private started = false;
  private destroyed = false;

  constructor(
    private readonly options: {
      canvas: HTMLCanvasElement;
      stage: HTMLElement;
      reducedMotion: boolean;
    },
  ) {
    this.context = options.canvas.getContext('2d');
    for (let index = 0; index < 14; index += 1) {
      this.lightMotes.push({
        x: 860 + Math.random() * 290,
        y: 260 + Math.random() * 310,
        radius: 1 + Math.random() * 1.4,
        velocity: -0.18 - Math.random() * 0.22,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  start(): void {
    if (this.started || !this.context) return;
    this.started = true;
    this.resize();

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        this.resize();
        this.requestFrame();
      });
      this.resizeObserver.observe(this.options.stage);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          this.inViewport = entries.some((entry) => entry.isIntersecting);
          if (this.inViewport) this.requestFrame();
          else this.cancelFrame();
        },
        { rootMargin: '120px' },
      );
      this.intersectionObserver.observe(this.options.stage);
    } else {
      this.inViewport = true;
    }

    window.addEventListener('resize', this.handleResize, { passive: true });
    if (this.activeIndex !== null) this.requestFrame();
  }

  setActiveIndex(index: number | null): void {
    this.activeIndex = index === 0 || index === 1 || index === 2 || index === 3 ? index : null;
    this.requestFrame();
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    this.started = false;
    this.cancelFrame();
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    window.removeEventListener('resize', this.handleResize);
    this.context?.clearRect(0, 0, this.width, this.height);
    this.resizeObserver = null;
    this.intersectionObserver = null;
  }

  private readonly handleResize = (): void => {
    this.resize();
    this.requestFrame();
  };

  private readonly renderFrame = (): void => {
    this.animationFrameId = null;
    if (this.destroyed || !this.started || !this.inViewport || !this.context) return;
    if (this.width < 100 || this.height < 100) return;

    this.draw();

    const stillAnimating =
      !this.options.reducedMotion &&
      (this.activeIndex !== null || this.hoverAmounts.some((amount) => amount > 0.012));
    if (stillAnimating) this.animationFrameId = window.requestAnimationFrame(this.renderFrame);
  };

  private resize(): void {
    const { canvas, stage } = this.options;
    this.width = stage.clientWidth || window.innerWidth;
    this.height = stage.clientHeight || 600;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(this.width * this.pixelRatio);
    canvas.height = Math.round(this.height * this.pixelRatio);
    this.context?.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
  }

  private requestFrame(): void {
    if (
      !this.destroyed &&
      this.started &&
      this.inViewport &&
      this.context &&
      this.animationFrameId === null
    ) {
      this.animationFrameId = window.requestAnimationFrame(this.renderFrame);
    }
  }

  private cancelFrame(): void {
    if (this.animationFrameId !== null) {
      window.cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  private draw(): void {
    const context = this.context;
    if (!context) return;

    if (!this.options.reducedMotion) this.elapsed += 0.018;
    const scaleX = this.width / REFERENCE_WIDTH;
    const scaleY = this.height / REFERENCE_HEIGHT;
    context.clearRect(0, 0, this.width, this.height);

    for (let index = 0; index < 4; index += 1) {
      const target = this.activeIndex === index ? 1 : 0;
      if (this.options.reducedMotion) this.hoverAmounts[index] = target;
      else this.hoverAmounts[index] += (target - this.hoverAmounts[index]) * 0.075;

      if (target === 1 && this.options.reducedMotion) {
        this.sweepPositions[index] = 0.5;
      } else if (target === 1) {
        this.sweepPositions[index] += 0.011;
        if (this.sweepPositions[index] > 1.45) this.sweepPositions[index] = -0.35;
      } else if (this.hoverAmounts[index] < 0.02) {
        this.sweepPositions[index] = -0.35;
      }
    }

    this.drawTiles(scaleX, scaleY);
    this.drawGlass(scaleX, scaleY);
    this.drawLighting(scaleX, scaleY);
    this.drawSteel(scaleX, scaleY);
  }

  private drawTiles(scaleX: number, scaleY: number): void {
    const amount = this.hoverAmounts[0];
    if (amount <= 0.01) return;

    this.drawAngledSweep(
      MONOLITH_POLYGONS[0],
      40,
      405,
      this.sweepPositions[0],
      0.42,
      74,
      `rgba(122, 201, 240, ${(amount * 0.25).toFixed(3)})`,
      scaleX,
      scaleY,
    );
    this.strokeEdges(
      MONOLITH_EDGES[0],
      scaleX,
      scaleY,
      `rgba(79, 166, 216, ${(0.06 + amount * 0.38).toFixed(3)})`,
      `rgba(226, 245, 255, ${(amount * 0.8).toFixed(3)})`,
      6 + amount * 12,
      1.4 + amount * 1.8,
      scaleX,
    );
  }

  private drawGlass(scaleX: number, scaleY: number): void {
    const amount = this.hoverAmounts[1];
    if (amount <= 0.01) return;

    this.drawAngledSweep(
      MONOLITH_POLYGONS[1],
      425,
      795,
      this.sweepPositions[1],
      -0.46,
      86,
      `rgba(173, 240, 255, ${(amount * 0.26).toFixed(3)})`,
      scaleX,
      scaleY,
    );
    this.strokeEdges(
      MONOLITH_EDGES[1],
      scaleX,
      scaleY,
      `rgba(91, 199, 218, ${(0.05 + amount * 0.36).toFixed(3)})`,
      `rgba(226, 251, 255, ${(amount * 0.82).toFixed(3)})`,
      6 + amount * 12,
      1.4 + amount * 2,
      scaleX,
    );
  }

  private drawLighting(scaleX: number, scaleY: number): void {
    const amount = this.hoverAmounts[2];
    if (amount <= 0.01) return;

    const context = this.context;
    if (!context) return;
    const lightPower = 0.08 + amount * 0.82;

    for (const ring of LIGHT_RINGS) {
      const centerX = ring.x * scaleX;
      const centerY = ring.y * scaleY;
      const radius = ring.rx * (1.75 + amount * 0.6) * scaleX;
      const gradient = context.createRadialGradient(centerX, centerY, 2, centerX, centerY, radius);
      gradient.addColorStop(0, `rgba(235, 248, 255, ${(lightPower * 0.62).toFixed(3)})`);
      gradient.addColorStop(0.45, `rgba(122, 201, 240, ${(lightPower * 0.28).toFixed(3)})`);
      gradient.addColorStop(1, 'rgba(79, 166, 216, 0)');
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.fill();

      if (amount > 0.04) {
        context.save();
        context.beginPath();
        context.ellipse(centerX, centerY, ring.rx * scaleX, ring.ry * scaleY, 0, 0, Math.PI * 2);
        context.strokeStyle = `rgba(226, 245, 255, ${(amount * 0.72).toFixed(3)})`;
        context.lineWidth = (2.2 + amount * 2) * scaleX;
        context.stroke();
        context.restore();
      }
    }

    if (amount <= 0.02) return;

    context.save();
    this.clipPolygon(MONOLITH_POLYGONS[2], scaleX, scaleY);
    const startX = 1112 * scaleX;
    const startY = 474 * scaleY;
    const coneGradient = context.createLinearGradient(startX, startY, 990 * scaleX, 635 * scaleY);
    coneGradient.addColorStop(0, `rgba(235, 248, 255, ${(amount * 0.52).toFixed(3)})`);
    coneGradient.addColorStop(0.55, `rgba(122, 201, 240, ${(amount * 0.2).toFixed(3)})`);
    coneGradient.addColorStop(1, 'rgba(79, 166, 216, 0)');
    context.fillStyle = coneGradient;
    context.beginPath();
    context.moveTo(startX - 14 * scaleX, startY - 8 * scaleY);
    context.lineTo(startX + 16 * scaleX, startY + 10 * scaleY);
    context.lineTo(1095 * scaleX, 645 * scaleY);
    context.lineTo(915 * scaleX, 610 * scaleY);
    context.closePath();
    context.fill();

    if (!this.options.reducedMotion) {
      for (const mote of this.lightMotes) {
        mote.y += mote.velocity;
        if (mote.y < 260) mote.y = 570;
        const twinkle = 0.55 + 0.45 * Math.sin(this.elapsed * 2.4 + mote.phase);
        context.beginPath();
        context.arc(mote.x * scaleX, mote.y * scaleY, mote.radius * scaleX, 0, Math.PI * 2);
        context.fillStyle = `rgba(226, 245, 255, ${(amount * twinkle * 0.68).toFixed(3)})`;
        context.fill();
      }
    }
    context.restore();

    this.strokeEdges(
      MONOLITH_EDGES[2],
      scaleX,
      scaleY,
      `rgba(122, 201, 240, ${(amount * 0.42).toFixed(3)})`,
      `rgba(239, 249, 255, ${(amount * 0.84).toFixed(3)})`,
      6 + amount * 12,
      1.4 + amount * 1.8,
      scaleX,
    );
  }

  private drawSteel(scaleX: number, scaleY: number): void {
    const amount = this.hoverAmounts[3];
    if (amount <= 0.01) return;

    this.drawAngledSweep(
      MONOLITH_POLYGONS[3],
      1210,
      1580,
      this.sweepPositions[3],
      0.24,
      92,
      `rgba(219, 237, 250, ${(amount * 0.28).toFixed(3)})`,
      scaleX,
      scaleY,
    );
    this.strokeEdges(
      MONOLITH_EDGES[3],
      scaleX,
      scaleY,
      `rgba(160, 197, 221, ${(0.05 + amount * 0.36).toFixed(3)})`,
      `rgba(255, 255, 255, ${(amount * 0.86).toFixed(3)})`,
      6 + amount * 11,
      1.4 + amount * 1.9,
      scaleX,
    );
  }

  private drawAngledSweep(
    polygon: readonly Point[],
    minimumX: number,
    maximumX: number,
    progress: number,
    angle: number,
    bandWidth: number,
    peakColor: string,
    scaleX: number,
    scaleY: number,
  ): void {
    const context = this.context;
    if (!context) return;

    context.save();
    this.clipPolygon(polygon, scaleX, scaleY);
    const centerX = (minimumX + progress * (maximumX - minimumX)) * scaleX;
    context.translate(centerX, 500 * scaleY);
    context.rotate(angle);
    const width = bandWidth * scaleX;
    const gradient = context.createLinearGradient(-width, 0, width, 0);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
    gradient.addColorStop(0.45, peakColor);
    gradient.addColorStop(0.55, peakColor);
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    context.fillStyle = gradient;
    context.fillRect(-width, -600 * scaleY, width * 2, 1200 * scaleY);
    context.restore();
  }

  private clipPolygon(polygon: readonly Point[], scaleX: number, scaleY: number): void {
    const context = this.context;
    if (!context || polygon.length === 0) return;

    context.beginPath();
    context.moveTo(polygon[0][0] * scaleX, polygon[0][1] * scaleY);
    for (let index = 1; index < polygon.length; index += 1) {
      context.lineTo(polygon[index][0] * scaleX, polygon[index][1] * scaleY);
    }
    context.closePath();
    context.clip();
  }

  private strokeEdges(
    edges: readonly (readonly Point[])[],
    scaleX: number,
    scaleY: number,
    outerColor: string,
    coreColor: string,
    outerWidth: number,
    coreWidth: number,
    lineScale: number,
  ): void {
    const context = this.context;
    if (!context) return;

    context.lineCap = 'round';
    context.lineJoin = 'round';
    for (const points of edges) {
      if (points.length === 0) continue;
      context.beginPath();
      context.moveTo(points[0][0] * scaleX, points[0][1] * scaleY);
      for (let index = 1; index < points.length; index += 1) {
        context.lineTo(points[index][0] * scaleX, points[index][1] * scaleY);
      }
      context.strokeStyle = outerColor;
      context.lineWidth = outerWidth * lineScale;
      context.stroke();

      if (coreWidth > 0) {
        context.strokeStyle = coreColor;
        context.lineWidth = coreWidth * lineScale;
        context.stroke();
      }
    }
  }
}
