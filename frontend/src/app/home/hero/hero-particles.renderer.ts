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
  private readonly scrollContainer: HTMLElement | null;
  private cachedBounds: DOMRect;
  private readonly context: CanvasRenderingContext2D | null;
  private readonly particles: DustParticle[] = [];
  private readonly prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    .matches;

  private resizeObserver: ResizeObserver | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private frameId: number | null = null;
  private lastFrameTime = 0;
  private isVisible = true;
  private width = 0;
  private height = 0;
  private pixelRatio = 1;
  private pointerX = 0;
  private pointerY = 0;
  private pointerClientX = -10000;
  private pointerClientY = -10000;
  private pointerTracked = false;
  private smoothPointerX = 0;
  private smoothPointerY = 0;
  private destroyed = false;

  constructor(heroElement: HTMLElement, canvas: HTMLCanvasElement) {
    this.heroElement = heroElement;
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
    this.cachedBounds = heroElement.getBoundingClientRect();
    this.scrollContainer = heroElement.closest<HTMLElement>('.home-screen');
  }

  start(): void {
    if (!this.context) return;

    this.resizeObserver = new ResizeObserver(this.resize);
    this.resizeObserver.observe(this.heroElement);

    if ('IntersectionObserver' in window) {
      this.isVisible = false;
      this.intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          this.setVisibility(entry?.isIntersecting ?? false);
        },
        { threshold: 0.01 },
      );
      this.intersectionObserver.observe(this.heroElement);
    }

    window.addEventListener('resize', this.resize, { passive: true });
    this.scrollContainer?.addEventListener('scroll', this.updateBounds, { passive: true });
    window.addEventListener('scroll', this.updateBounds, { passive: true });
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    window.addEventListener('blur', this.resetPointer);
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
      this.renderFrame(0);
    } else if (this.isVisible) {
      this.frameId = window.requestAnimationFrame(this.animate);
    }
  }

  destroy(): void {
    this.destroyed = true;
    if (this.frameId !== null) window.cancelAnimationFrame(this.frameId);
    this.frameId = null;
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    this.resizeObserver = null;
    this.intersectionObserver = null;
    window.removeEventListener('resize', this.resize);
    this.scrollContainer?.removeEventListener('scroll', this.updateBounds);
    window.removeEventListener('scroll', this.updateBounds);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('blur', this.resetPointer);
    this.context?.clearRect(0, 0, this.width, this.height);
  }

  private readonly resize = (): void => {
    const context = this.context;
    if (!context) return;

    this.width = Math.max(1, this.heroElement.clientWidth);
    this.height = Math.max(1, this.heroElement.clientHeight);
    const maxPixelRatio = window.matchMedia('(max-width: 680px)').matches ? 1 : 1.25;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, maxPixelRatio);
    this.canvas.width = Math.round(this.width * this.pixelRatio);
    this.canvas.height = Math.round(this.height * this.pixelRatio);
    context.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
    this.updateBounds();
    if (this.prefersReducedMotion) this.renderFrame();
  };

  private readonly updateBounds = (): void => {
    this.cachedBounds = this.heroElement.getBoundingClientRect();
    if (this.pointerTracked) this.updatePointerTarget();
  };

  private readonly onPointerMove = (event: PointerEvent): void => {
    this.pointerClientX = event.clientX;
    this.pointerClientY = event.clientY;
    this.pointerTracked = true;
    this.updatePointerTarget();
  };

  private readonly updatePointerTarget = (): void => {
    const bounds = this.cachedBounds;
    if (
      bounds.width === 0 ||
      bounds.height === 0 ||
      this.pointerClientX < bounds.left ||
      this.pointerClientX > bounds.right ||
      this.pointerClientY < bounds.top ||
      this.pointerClientY > bounds.bottom
    ) {
      this.pointerX = 0;
      this.pointerY = 0;
    } else {
      this.pointerX = ((this.pointerClientX - bounds.left) / bounds.width - 0.5) * 65;
      this.pointerY = ((this.pointerClientY - bounds.top) / bounds.height - 0.5) * 42;
    }

    if (this.prefersReducedMotion) this.renderFrame();
  };

  private readonly resetPointer = (): void => {
    this.pointerTracked = false;
    this.pointerX = 0;
    this.pointerY = 0;
    if (this.prefersReducedMotion) this.renderFrame();
  };

  private setVisibility(isVisible: boolean): void {
    if (this.destroyed || this.isVisible === isVisible) return;
    this.isVisible = isVisible;

    if (!isVisible) {
      if (this.frameId !== null) window.cancelAnimationFrame(this.frameId);
      this.frameId = null;
      this.lastFrameTime = 0;
      return;
    }

    if (this.prefersReducedMotion) {
      this.renderFrame(0);
      return;
    }

    this.lastFrameTime = 0;
    this.frameId = window.requestAnimationFrame(this.animate);
  }

  private readonly animate = (now: number): void => {
    if (this.destroyed || !this.isVisible) return;

    if (this.lastFrameTime === 0 || now - this.lastFrameTime >= 1000 / 30) {
      const deltaFrames =
        this.lastFrameTime === 0 ? 1 : Math.min((now - this.lastFrameTime) / (1000 / 60), 3);
      this.lastFrameTime = now;
      this.renderFrame(deltaFrames);
    }

    this.frameId = window.requestAnimationFrame(this.animate);
  };

  private renderFrame(deltaFrames = 1): void {
    const context = this.context;
    if (!context || this.destroyed) return;

    const pointerEase = 1 - Math.pow(1 - 0.08, deltaFrames);
    this.smoothPointerX += (this.pointerX - this.smoothPointerX) * pointerEase;
    this.smoothPointerY += (this.pointerY - this.smoothPointerY) * pointerEase;
    context.clearRect(0, 0, this.width, this.height);

    for (const particle of this.particles) {
      if (!this.prefersReducedMotion) {
        particle.x += particle.velocityX * deltaFrames;
        particle.y += particle.velocityY * deltaFrames;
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
