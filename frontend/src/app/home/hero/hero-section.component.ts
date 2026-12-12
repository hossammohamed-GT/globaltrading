import { isPlatformBrowser } from '@angular/common';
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
import { HeroParticlesRenderer } from './hero-particles.renderer';
import type { HeroSceneRenderer } from './hero-scene.renderer';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css',
})
export class HeroSectionComponent implements AfterViewInit, OnDestroy {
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
  private destroyed = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.particlesRenderer = new HeroParticlesRenderer(
      this.heroStage.nativeElement,
      this.particlesCanvas.nativeElement,
    );
    this.particlesRenderer.start();

    void import('./hero-scene.renderer')
      .then(({ HeroSceneRenderer: Renderer }) => {
        if (this.destroyed) return;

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
        if (!this.destroyed) this.webglReady.set(false);
      });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.sceneRenderer?.destroy();
    this.particlesRenderer?.destroy();
    this.sceneRenderer = null;
    this.particlesRenderer = null;
  }
}
