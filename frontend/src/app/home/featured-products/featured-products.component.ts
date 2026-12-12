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
import { FeaturedProductsLightingRenderer } from './featured-products-lighting.renderer';

@Component({
  selector: 'app-featured-products',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './featured-products.component.html',
  styleUrl: './featured-products.component.css',
})
export class FeaturedProductsComponent implements AfterViewInit, OnChanges, OnDestroy {
  readonly active = input(false);
  readonly mirrorLit = signal(false);

  @ViewChild('visualStage', { static: true })
  private readonly visualStage!: ElementRef<HTMLElement>;
  @ViewChild('lightingCanvas', { static: true })
  private readonly lightingCanvas!: ElementRef<HTMLCanvasElement>;

  private readonly platformId = inject(PLATFORM_ID);
  private lightingRenderer: FeaturedProductsLightingRenderer | null = null;
  private viewInitialized = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.viewInitialized = true;
    this.syncRenderer();
  }

  ngOnChanges(): void {
    if (this.viewInitialized) this.syncRenderer();
  }

  ngOnDestroy(): void {
    this.stopRenderer();
  }

  private syncRenderer(): void {
    this.stopRenderer();
    if (!this.active() || !isPlatformBrowser(this.platformId)) return;

    this.lightingRenderer = new FeaturedProductsLightingRenderer(
      this.visualStage.nativeElement,
      this.lightingCanvas.nativeElement,
    );
    this.lightingRenderer.start();
  }

  private stopRenderer(): void {
    this.lightingRenderer?.destroy();
    this.lightingRenderer = null;
    this.mirrorLit.set(false);
  }

  onMirrorPointerEnter(event: PointerEvent): void {
    if (event.pointerType !== 'touch') this.mirrorLit.set(true);
  }

  onMirrorPointerLeave(event: PointerEvent): void {
    if (event.pointerType !== 'touch') this.mirrorLit.set(false);
  }

  onMirrorPointerDown(event: PointerEvent): void {
    if (event.pointerType === 'touch') this.mirrorLit.update((isLit) => !isLit);
  }

  onMirrorFocus(): void {
    this.mirrorLit.set(true);
  }

  onMirrorBlur(): void {
    this.mirrorLit.set(false);
  }
}
