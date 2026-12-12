import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnChanges,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  inject,
  input,
  signal,
} from '@angular/core';
import { HeroParticlesRenderer } from './hero-particles.renderer';
import type { HeroSceneRenderer } from './hero-scene.renderer';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css',
})
export class HeroSectionComponent implements AfterViewInit, OnChanges, OnDestroy {
  readonly active = input(false);
  readonly webglReady = signal(false);
  readonly ctaTop = signal<number | null>(null);

  @ViewChild('heroStage', { static: true })
  private readonly heroStage!: ElementRef<HTMLElement>;
  @ViewChild('heroImage', { static: true })
  private readonly heroImage!: ElementRef<HTMLImageElement>;
  @ViewChild('heroCanvas', { static: true })
  private readonly heroCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('particlesCanvas', { static: true })
  private readonly particlesCanvas!: ElementRef<HTMLCanvasElement>;

  private readonly platformId = inject(PLATFORM_ID);
  private sceneRenderer: HeroSceneRenderer | null = null;
  private particlesRenderer: HeroParticlesRenderer | null = null;
  private rendererGeneration = 0;
  private viewInitialized = false;
  private destroyed = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.viewInitialized = true;
    this.syncRenderers();
  }

  ngOnChanges(): void {
    if (this.viewInitialized) this.syncRenderers();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.stopRenderers();
  }

  private syncRenderers(): void {
    this.stopRenderers();
    if (this.destroyed || !this.active() || !isPlatformBrowser(this.platformId)) return;

    const generation = this.rendererGeneration;
    this.particlesRenderer = new HeroParticlesRenderer(
      this.heroStage.nativeElement,
      this.particlesCanvas.nativeElement,
    );
    this.particlesRenderer.start();

    void import('./hero-scene.renderer')
      .then(({ HeroSceneRenderer: Renderer }) => {
        if (this.destroyed || !this.active() || generation !== this.rendererGeneration) return;

        const renderer = new Renderer({
          canvas: this.heroCanvas.nativeElement,
          heroElement: this.heroStage.nativeElement,
          sourceImage: this.heroImage.nativeElement,
          onReady: (isReady) => this.webglReady.set(isReady),
          onCtaPosition: (top) => this.ctaTop.set(top),
        });
        this.sceneRenderer = renderer;
        renderer.start();
      })
      .catch(() => {
        if (!this.destroyed && generation === this.rendererGeneration) this.webglReady.set(false);
      });
  }

  private stopRenderers(): void {
    this.rendererGeneration += 1;
    this.sceneRenderer?.destroy();
    this.particlesRenderer?.destroy();
    this.sceneRenderer = null;
    this.particlesRenderer = null;
    this.webglReady.set(false);
    this.ctaTop.set(null);
  }
}
