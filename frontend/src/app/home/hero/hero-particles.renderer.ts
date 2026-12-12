interface DustParticle {
  x: number;
  y: number;
  radius: number;
  velocityX: number;
  velocityY: number;
  opacity: number;
}

export class HeroParticlesRenderer {
  private readonly heroElement: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D | null;
  private readonly particles: DustParticle[] = [];
  private readonly prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    .matches;

  private resizeObserver: ResizeObserver | null = null;
  private frameId: number | null = null;
  private width = 0;
  private height = 0;
  private pixelRatio = 1;
  private pointerX = 0;
  private pointerY = 0;
  private smoothPointerX = 0;
  private smoothPointerY = 0;
  private destroyed = false;

  constructor(heroElement: HTMLElement, canvas: HTMLCanvasElement) {
    this.heroElement = heroElement;
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
  }

  start(): void {
    if (!this.context) return;

    this.resizeObserver = new ResizeObserver(this.resize);
    this.resizeObserver.observe(this.heroElement);
    window.addEventListener('resize', this.resize, { passive: true });
    this.heroElement.addEventListener('pointermove', this.onPointerMove, { passive: true });
    this.resize();

    for (let index = 0; index < 36; index += 1) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 1.7 + 0.5,
        velocityX: (Math.random() - 0.5) * 0.22,
        velocityY: -Math.random() * 0.28 - 0.06,
        opacity: Math.random() * 0.45 + 0.15,
      });
    }

    if (this.prefersReducedMotion) {
      this.renderFrame();
    } else {
      this.frameId = window.requestAnimationFrame(this.animate);
    }
  }

  destroy(): void {
    this.destroyed = true;
    if (this.frameId !== null) window.cancelAnimationFrame(this.frameId);
    this.frameId = null;
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    window.removeEventListener('resize', this.resize);
    this.heroElement.removeEventListener('pointermove', this.onPointerMove);
    this.context?.clearRect(0, 0, this.width, this.height);
  }

  private readonly resize = (): void => {
    const context = this.context;
    if (!context) return;

    this.width = Math.max(1, this.heroElement.clientWidth);
    this.height = Math.max(1, this.heroElement.clientHeight);
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(this.width * this.pixelRatio);
    this.canvas.height = Math.round(this.height * this.pixelRatio);
    context.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
    if (this.prefersReducedMotion) this.renderFrame();
  };

  private readonly onPointerMove = (event: PointerEvent): void => {
    const bounds = this.heroElement.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) return;

    this.pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 65;
    this.pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 42;
    if (this.prefersReducedMotion) this.renderFrame();
  };

  private readonly animate = (): void => {
    if (this.destroyed) return;
    this.renderFrame();
    this.frameId = window.requestAnimationFrame(this.animate);
  };

  private renderFrame(): void {
    const context = this.context;
    if (!context || this.destroyed) return;

    this.smoothPointerX += (this.pointerX - this.smoothPointerX) * 0.08;
    this.smoothPointerY += (this.pointerY - this.smoothPointerY) * 0.08;
    context.clearRect(0, 0, this.width, this.height);

    for (const particle of this.particles) {
      if (!this.prefersReducedMotion) {
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;
        if (particle.y < -10) {
          particle.y = this.height + 10;
          particle.x = Math.random() * this.width;
        }
        if (particle.x < -10) particle.x = this.width + 10;
        if (particle.x > this.width + 10) particle.x = -10;
      }

      const depth = particle.radius * 0.55;
      context.beginPath();
      context.arc(
        particle.x - this.smoothPointerX * depth,
        particle.y - this.smoothPointerY * depth,
        particle.radius,
        0,
        Math.PI * 2,
      );
      context.fillStyle = `rgba(255, 224, 150, ${particle.opacity.toFixed(3)})`;
      context.fill();
    }
  }
}
