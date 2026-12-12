import {
  CanvasTexture,
  type IUniform,
  LinearFilter,
  Mesh,
  NoToneMapping,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Texture,
  Vector2,
  Vector4,
  WebGLRenderer,
} from 'three';
import { heroFragmentShader, heroVertexShader } from './hero-scene.shaders';

interface HeroSceneOptions {
  canvas: HTMLCanvasElement;
  heroElement: HTMLElement;
  sourceImage: HTMLImageElement;
  onReady: (isReady: boolean) => void;
  onCtaPosition: (top: number) => void;
}

interface HeroUniforms extends Record<string, IUniform> {
  uBg: { value: Texture };
  uText: { value: CanvasTexture };
  uTime: { value: number };
  uRes: { value: Vector2 };
  uImgRes: { value: Vector2 };
  uMouse: { value: Vector2 };
  uTrail: { value: Vector4[] };
  uWater: { value: Vector4[] };
}

const MAX_TRAIL_POINTS = 28;
const MAX_WATER_RIPPLES = 14;

export class HeroSceneRenderer {
  private readonly options: HeroSceneOptions;
  private readonly scrollContainer: HTMLElement | null;
  private cachedBounds: DOMRect;
  private readonly trail = Array.from(
    { length: MAX_TRAIL_POINTS },
    () => new Vector4(-10, -10, 0, 0),
  );
  private readonly waterRipples = Array.from(
    { length: MAX_WATER_RIPPLES },
    () => new Vector4(-10, -10, 0, 0),
  );
  private readonly mousePosition = new Vector2(0.5, 0.5);
  private readonly smoothMouse = new Vector2(0.5, 0.5);
  private readonly previousSmoothMouse = new Vector2(0.5, 0.5);
  private readonly lastWaterPosition = new Vector2(-10, -10);
  private readonly textCanvas = document.createElement('canvas');
  private readonly prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    .matches;

  private renderer: WebGLRenderer | null = null;
  private scene: Scene | null = null;
  private camera: OrthographicCamera | null = null;
  private geometry: PlaneGeometry | null = null;
  private material: ShaderMaterial | null = null;
  private backgroundTexture: Texture | null = null;
  private textTexture: CanvasTexture | null = null;
  private uniforms: HeroUniforms | null = null;
  private textContext: CanvasRenderingContext2D | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private frameId: number | null = null;
  private lastFrameTime = 0;
  private isVisible = true;
  private trailIndex = 0;
  private waterIndex = 0;
  private destroyed = false;

  constructor(options: HeroSceneOptions) {
    this.options = options;
    this.cachedBounds = options.heroElement.getBoundingClientRect();
    this.scrollContainer = options.heroElement.closest<HTMLElement>('.home-screen');
  }

  start(): void {
    this.options.onReady(false);

    try {
      this.renderer = new WebGLRenderer({
        canvas: this.options.canvas,
        alpha: false,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.toneMapping = NoToneMapping;
    this.scene = new Scene();
    this.camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

    this.textContext = this.textCanvas.getContext('2d');
    if (!this.textContext) {
      this.renderer.dispose();
      this.renderer = null;
      return;
    }

    this.textTexture = new CanvasTexture(this.textCanvas);
    this.textTexture.colorSpace = SRGBColorSpace;
    this.textTexture.minFilter = LinearFilter;
    this.textTexture.magFilter = LinearFilter;
    this.textTexture.generateMipmaps = false;

    this.backgroundTexture = new Texture(this.options.sourceImage);
    this.backgroundTexture.colorSpace = SRGBColorSpace;
    this.backgroundTexture.minFilter = LinearFilter;
    this.backgroundTexture.magFilter = LinearFilter;
    this.backgroundTexture.generateMipmaps = false;

    this.uniforms = {
      uBg: { value: this.backgroundTexture },
      uText: { value: this.textTexture },
      uTime: { value: 0 },
      uRes: { value: new Vector2(1, 1) },
      uImgRes: { value: new Vector2(1600, 900) },
      uMouse: { value: new Vector2(0.5, 0.5) },
      uTrail: { value: this.trail },
      uWater: { value: this.waterRipples },
    };

    this.material = new ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: heroVertexShader,
      fragmentShader: heroFragmentShader,
      toneMapped: false,
    });
    this.geometry = new PlaneGeometry(2, 2);
    this.scene.add(new Mesh(this.geometry, this.material));

    this.resizeObserver = new ResizeObserver(this.handleResize);
    this.resizeObserver.observe(this.options.heroElement);

    if ('IntersectionObserver' in window) {
      this.isVisible = false;
      this.intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          this.setVisibility(entry?.isIntersecting ?? false);
        },
        { threshold: 0.01 },
      );
      this.intersectionObserver.observe(this.options.heroElement);
    }

    window.addEventListener('resize', this.handleResize, { passive: true });
    this.scrollContainer?.addEventListener('scroll', this.updateBounds, { passive: true });
    window.addEventListener('scroll', this.updateBounds, { passive: true });
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', this.handlePointerDown, { passive: true });
    window.addEventListener('blur', this.handlePointerLeave);
    this.options.sourceImage.addEventListener('load', this.handleImageLoad);
    this.options.sourceImage.addEventListener('error', this.handleImageError);

    this.handleResize();
    if (this.options.sourceImage.complete && this.options.sourceImage.naturalWidth > 0) {
      this.handleImageLoad();
    }

    document.fonts?.ready
      .then(() => {
        if (!this.destroyed) this.paintHeroText();
      })
      .catch(() => undefined);

    if (this.prefersReducedMotion) {
      this.renderFrame(0);
    } else if (this.isVisible) {
      this.frameId = window.requestAnimationFrame(this.animate);
    }
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;

    if (this.frameId !== null) window.cancelAnimationFrame(this.frameId);
    this.frameId = null;
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    this.resizeObserver = null;
    this.intersectionObserver = null;

    window.removeEventListener('resize', this.handleResize);
    this.scrollContainer?.removeEventListener('scroll', this.updateBounds);
    window.removeEventListener('scroll', this.updateBounds);
    window.removeEventListener('pointermove', this.handlePointerMove);
    window.removeEventListener('pointerdown', this.handlePointerDown);
    window.removeEventListener('blur', this.handlePointerLeave);
    this.options.sourceImage.removeEventListener('load', this.handleImageLoad);
    this.options.sourceImage.removeEventListener('error', this.handleImageError);

    this.geometry?.dispose();
    this.material?.dispose();
    this.backgroundTexture?.dispose();
    this.textTexture?.dispose();
    this.renderer?.dispose();

    this.geometry = null;
    this.material = null;
    this.backgroundTexture = null;
    this.textTexture = null;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.uniforms = null;
  }

  private readonly handleResize = (): void => {
    const renderer = this.renderer;
    const uniforms = this.uniforms;
    if (!renderer || !uniforms) return;

    const width = this.options.heroElement.clientWidth || 1280;
    const height = this.options.heroElement.clientHeight || 720;
    renderer.setPixelRatio(this.getPixelRatio());
    renderer.setSize(width, height, false);
    uniforms.uRes.value.set(width, height);
    this.updateBounds();
    this.paintHeroText();
    this.renderFrame(0);
  };

  private readonly handleImageLoad = (): void => {
    if (!this.backgroundTexture || this.options.sourceImage.naturalWidth === 0) return;

    this.uniforms?.uImgRes.value.set(
      this.options.sourceImage.naturalWidth,
      this.options.sourceImage.naturalHeight,
    );
    this.backgroundTexture.needsUpdate = true;
    this.options.onReady(true);
    this.renderFrame(0);
  };

  private readonly handleImageError = (): void => {
    this.options.onReady(false);
  };

  private readonly updateBounds = (): void => {
    this.cachedBounds = this.options.heroElement.getBoundingClientRect();
  };

  private readonly handlePointerMove = (event: PointerEvent): void => {
    if (this.prefersReducedMotion) return;

    const bounds = this.cachedBounds;
    if (
      bounds.width === 0 ||
      bounds.height === 0 ||
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    ) {
      this.mousePosition.set(0.5, 0.5);
      return;
    }

    const x = (event.clientX - bounds.left) / bounds.width;
    const y = 1 - (event.clientY - bounds.top) / bounds.height;
    const normalizedX = this.clamp(x, 0, 1);
    const normalizedY = this.clamp(y, 0, 1);
    this.mousePosition.set(normalizedX, normalizedY);

    if (normalizedY < 0.44) {
      const distance = Math.hypot(
        normalizedX - this.lastWaterPosition.x,
        normalizedY - this.lastWaterPosition.y,
      );
      if (distance > 0.025) this.addWaterRipple(normalizedX, normalizedY, 1);
    }
  };

  private readonly handlePointerDown = (event: PointerEvent): void => {
    if (this.prefersReducedMotion) return;

    const bounds = this.cachedBounds;
    if (
      bounds.width === 0 ||
      bounds.height === 0 ||
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    ) {
      return;
    }

    const x = this.clamp((event.clientX - bounds.left) / bounds.width, 0, 1);
    const y = this.clamp(1 - (event.clientY - bounds.top) / bounds.height, 0, 1);
    this.addWaterRipple(x, y, 1.25);
  };

  private readonly handlePointerLeave = (): void => {
    if (this.prefersReducedMotion) return;
    this.mousePosition.set(0.5, 0.5);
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
    if (this.destroyed || !this.renderer || !this.isVisible) return;

    if (this.lastFrameTime === 0 || now - this.lastFrameTime >= 1000 / 30) {
      const deltaSeconds =
        this.lastFrameTime === 0 ? 0 : Math.min((now - this.lastFrameTime) / 1000, 0.05);
      this.lastFrameTime = now;
      this.renderFrame(deltaSeconds);
    }

    this.frameId = window.requestAnimationFrame(this.animate);
  };

  private getPixelRatio(): number {
    const maxPixelRatio = window.matchMedia('(max-width: 680px)').matches ? 1 : 1.25;
    return Math.min(window.devicePixelRatio || 1, maxPixelRatio);
  }

  private renderFrame(deltaSeconds: number): void {
    const renderer = this.renderer;
    const scene = this.scene;
    const camera = this.camera;
    const uniforms = this.uniforms;
    if (!renderer || !scene || !camera || !uniforms || this.destroyed) return;

    uniforms.uTime.value += deltaSeconds;
    this.previousSmoothMouse.copy(this.smoothMouse);
    this.smoothMouse.lerp(this.mousePosition, 0.14);
    uniforms.uMouse.value.copy(this.smoothMouse);

    const velocityX = (this.smoothMouse.x - this.previousSmoothMouse.x) * 4.2;
    const velocityY = (this.smoothMouse.y - this.previousSmoothMouse.y) * 4.2;
    const speed = Math.hypot(velocityX, velocityY);
    if (speed > 0.002) {
      const cap = Math.min(speed, 0.2) / speed;
      this.trail[this.trailIndex].set(
        this.smoothMouse.x,
        this.smoothMouse.y,
        velocityX * cap,
        velocityY * cap,
      );
      this.trailIndex = (this.trailIndex + 1) % MAX_TRAIL_POINTS;
    }

    const trailDecay = Math.pow(0.18, deltaSeconds);
    for (const trailPoint of this.trail) {
      trailPoint.z *= trailDecay;
      trailPoint.w *= trailDecay;
    }

    for (const ripple of this.waterRipples) {
      if (ripple.z > 0.005) {
        ripple.z *= Math.pow(0.32, deltaSeconds);
        ripple.w += deltaSeconds * 0.26;
      } else {
        ripple.z = 0;
      }
    }

    renderer.render(scene, camera);
  }

  private paintHeroText(): void {
    const context = this.textContext;
    const texture = this.textTexture;
    const hero = this.options.heroElement;
    if (!context || !texture) return;

    const width = hero.clientWidth || 1280;
    const height = hero.clientHeight || 720;
    const pixelRatio = this.getPixelRatio();
    this.textCanvas.width = Math.round(width * pixelRatio);
    this.textCanvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);

    const paddingX = Math.max(28, Math.min(92, width * 0.062));
    const anchorX = paddingX;
    const isMobile = width <= 640;
    context.textAlign = 'left';
    context.textBaseline = 'top';

    const mobileTitleSize = Math.min(72, width * 0.12);
    const isCompactMobile = isMobile && height <= 520;
    const titleSize = isMobile
      ? Math.max(34, isCompactMobile ? Math.min(mobileTitleSize, height * 0.095) : mobileTitleSize)
      : Math.max(48, Math.min(100, Math.min(width * 0.068, height * 0.122)));
    const lineHeight = titleSize * 0.98;
    const subtitleSize = Math.max(15, Math.min(18, Math.min(width * 0.012, height * 0.025)));
    const headlineLines = ['Considered', 'Materials.', 'Exceptional', 'Spaces.'];
    const subtitleLines = [
      'Premium solutions in sanitary ware,',
      'tiles, lighting, and glass partitions',
      'for modern architecture.',
    ];
    const eyebrowLineHeight = 17;
    const eyebrowToTitleGap = 12;
    const titleToDescriptionGap = Math.max(16, Math.round(titleSize * 0.28));
    const descriptionLineHeight = subtitleSize * 1.42;
    const ctaGap = 16;
    const ctaHeight = 48;
    const contentHeight =
      eyebrowLineHeight +
      eyebrowToTitleGap +
      headlineLines.length * lineHeight +
      titleToDescriptionGap +
      subtitleLines.length * descriptionLineHeight +
      ctaGap +
      ctaHeight;
    const mobileMaxTop = Math.max(0, height - contentHeight);
    const mobileTopInset = Math.min(82, Math.max(48, height * 0.16), mobileMaxTop);
    const centeredMobileTop = Math.min(mobileMaxTop, (height - contentHeight) / 2 + 8);
    const topY = isMobile
      ? Math.max(mobileTopInset, centeredMobileTop)
      : Math.max(86, height * 0.13);

    context.save();
    context.shadowColor = 'rgba(0, 10, 24, 0.82)';
    context.shadowBlur = 10;
    context.shadowOffsetY = 2;
    context.font = '600 13.5px "Plus Jakarta Sans", Inter, sans-serif';
    context.fillStyle = 'rgba(200, 231, 247, 0.98)';
    context.fillText('BUILDING MATERIALS SOLUTIONS', anchorX, topY);

    const eyebrowWidth = context.measureText('BUILDING MATERIALS SOLUTIONS').width;
    context.shadowBlur = 0;
    context.shadowOffsetY = 0;
    context.strokeStyle = 'rgba(122, 201, 240, 0.94)';
    context.lineWidth = 1.2;
    context.beginPath();
    context.moveTo(anchorX + eyebrowWidth + 12, topY + 7);
    context.lineTo(anchorX + eyebrowWidth + 56, topY + 7);
    context.stroke();

    context.shadowColor = 'rgba(0, 10, 24, 0.82)';
    context.shadowBlur = 10;
    context.shadowOffsetY = 2;
    let y = topY + eyebrowLineHeight + eyebrowToTitleGap;
    headlineLines.forEach((line, index) => {
      if (index >= 2) {
        context.font = `italic 600 ${Math.round(titleSize * 1.02)}px "Playfair Display", Georgia, serif`;
        context.fillStyle = '#9bd7f3';
      } else {
        context.font = `700 ${Math.round(titleSize)}px "Plus Jakarta Sans", Inter, sans-serif`;
        context.fillStyle = '#f5f8fc';
      }
      context.fillText(line, anchorX, y);
      y += lineHeight;
    });

    y += titleToDescriptionGap;
    context.font = `400 ${subtitleSize}px Inter, sans-serif`;
    context.fillStyle = 'rgba(245, 248, 252, 0.96)';
    for (const line of subtitleLines) {
      context.fillText(line, anchorX, y);
      y += descriptionLineHeight;
    }
    context.restore();

    this.options.onCtaPosition(Math.round(y + ctaGap));
    texture.needsUpdate = true;
  }

  private addWaterRipple(x: number, y: number, strength: number): void {
    this.waterRipples[this.waterIndex].set(x, y, strength, 0.008);
    this.waterIndex = (this.waterIndex + 1) % MAX_WATER_RIPPLES;
    this.lastWaterPosition.set(x, y);
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }
}
