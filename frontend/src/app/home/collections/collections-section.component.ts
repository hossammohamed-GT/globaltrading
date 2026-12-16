import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnChanges,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  inject,
  input,
  signal,
} from '@angular/core';
import type { CollectionsHoverRenderer } from './collections-hover.renderer';

type CollectionTheme = 'tiles' | 'glass' | 'light' | 'steel';

interface CollectionProduct {
  title: string;
  alt: string;
  image: string;
  filter?: string;
  transform?: string;
}

interface CollectionCard {
  theme: CollectionTheme;
  headingLines: readonly string[];
  description: string;
  ctaLabel: string;
  buttonImage: string;
  products: readonly CollectionProduct[];
}

const COLLECTION_ASSET_PATH = '/images/sections/collections/';

@Component({
  selector: 'app-collections-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './collections-section.component.html',
  styleUrl: './collections-section.component.css',
})
export class CollectionsSectionComponent implements AfterViewInit, OnChanges, OnDestroy {
  readonly active = input(false);
  readonly activeCollectionIndex = signal<number | null>(null);
  readonly activeCollectionTheme = signal<CollectionTheme | null>(null);
  readonly cursorVisible = signal(false);
  readonly cursorOverControl = signal(false);

  readonly collections: readonly CollectionCard[] = [
    {
      theme: 'tiles',
      headingLines: ['Tiles'],
      description: 'Premium tiles and porcelain slabs for elegant spaces.',
      ctaLabel: 'Explore Tiles',
      buttonImage: `${COLLECTION_ASSET_PATH}gt_btn_tiles.png`,
      products: [
        {
          title: 'Calacatta Oro Slab (TL-120)',
          alt: 'Calacatta Oro porcelain slab, TL-120',
          image: `${COLLECTION_ASSET_PATH}gt_p_tl120.jpg`,
        },
        {
          title: 'Roman Travertine Vein (TL-204)',
          alt: 'Roman Travertine porcelain slab, TL-204',
          image: `${COLLECTION_ASSET_PATH}gt_p_tl204.jpg`,
        },
        {
          title: 'Basaltina Dark Slate (TL-318)',
          alt: 'Basaltina dark slate tile, TL-318',
          image: `${COLLECTION_ASSET_PATH}gt_p_tl318.jpg`,
        },
        {
          title: 'Statuario Honed Slab (TL-410)',
          alt: 'Statuario honed slab, TL-410',
          image: `${COLLECTION_ASSET_PATH}gt_p_tl120.jpg`,
          filter: 'contrast(1.08) brightness(0.95)',
          transform: 'rotate(90deg) scale(1.1)',
        },
        {
          title: 'Sand Limestone Matte (TL-525)',
          alt: 'Sand limestone matte tile, TL-525',
          image: `${COLLECTION_ASSET_PATH}gt_p_tl204.jpg`,
          filter: 'sepia(0.18) brightness(1.04)',
        },
      ],
    },
    {
      theme: 'glass',
      headingLines: ['Glass', 'Partitions'],
      description: 'Modern glass solutions for open, elegant, and functional spaces.',
      ctaLabel: 'Explore Glass',
      buttonImage: `${COLLECTION_ASSET_PATH}gt_btn_glass.png`,
      products: [
        {
          title: 'Slim Bronze Mullion Frame (GP-101)',
          alt: 'Slim bronze mullion frame, GP-101',
          image: `${COLLECTION_ASSET_PATH}gt_p_gp101.jpg`,
        },
        {
          title: 'Acoustic Pivot Hinge (GP-205)',
          alt: 'Acoustic glass pivot hinge, GP-205',
          image: `${COLLECTION_ASSET_PATH}gt_p_gp205.jpg`,
        },
        {
          title: 'Flush Architectural Handle (GP-330)',
          alt: 'Flush architectural glass handle, GP-330',
          image: `${COLLECTION_ASSET_PATH}gt_p_gp330.jpg`,
        },
        {
          title: 'Smoked Tempered Wall (GP-412)',
          alt: 'Smoked tempered glass wall, GP-412',
          image: `${COLLECTION_ASSET_PATH}gt_p_gp101.jpg`,
          filter: 'hue-rotate(-14deg) contrast(1.06)',
        },
        {
          title: 'Double-Glazed Acoustic (GP-508)',
          alt: 'Double-glazed acoustic partition, GP-508',
          image: `${COLLECTION_ASSET_PATH}gt_p_gp205.jpg`,
          filter: 'brightness(0.96) contrast(1.08)',
        },
      ],
    },
    {
      theme: 'light',
      headingLines: ['Lighting'],
      description: 'Stylish lighting solutions that enhance the beauty of every space.',
      ctaLabel: 'Explore Lighting',
      buttonImage: `${COLLECTION_ASSET_PATH}gt_btn_light.png`,
      products: [
        {
          title: 'Recessed 2700K Downlight (LT-101)',
          alt: 'Recessed 2700K downlight, LT-101',
          image: `${COLLECTION_ASSET_PATH}gt_p_lt101.jpg`,
        },
        {
          title: 'Architectural Track Spot (LT-220)',
          alt: 'Architectural track spotlight, LT-220',
          image: `${COLLECTION_ASSET_PATH}gt_p_lt220.jpg`,
        },
        {
          title: 'Aurelia Ring Pendant (LT-305)',
          alt: 'Aurelia ring pendant light, LT-305',
          image: `${COLLECTION_ASSET_PATH}gt_p_lt305.jpg`,
        },
        {
          title: 'Warm Recessed Trimless (LT-418)',
          alt: 'Warm trimless recessed lighting, LT-418',
          image: `${COLLECTION_ASSET_PATH}gt_p_lt101.jpg`,
          filter: 'saturate(1.18) brightness(1.03)',
        },
        {
          title: 'Dual Linear Pendant (LT-512)',
          alt: 'Dual linear pendant light, LT-512',
          image: `${COLLECTION_ASSET_PATH}gt_p_lt305.jpg`,
          filter: 'contrast(1.08) saturate(1.12)',
        },
      ],
    },
    {
      theme: 'steel',
      headingLines: ['Stainless', 'Steel'],
      description: 'High-quality stainless steel products for modern architectural spaces.',
      ctaLabel: 'Explore Stainless Steel',
      buttonImage: `${COLLECTION_ASSET_PATH}gt_btn_steel.png`,
      products: [
        {
          title: 'Brushed Satin Dispenser (SS-101)',
          alt: 'Brushed satin dispenser, SS-101',
          image: `${COLLECTION_ASSET_PATH}gt_p_ss101.jpg`,
        },
        {
          title: 'Linear Floor Shower Channel (SS-220)',
          alt: 'Linear floor shower channel, SS-220',
          image: `${COLLECTION_ASSET_PATH}gt_p_ss220.jpg`,
        },
        {
          title: 'Architectural Floor Drain (SS-305)',
          alt: 'Architectural floor drain, SS-305',
          image: `${COLLECTION_ASSET_PATH}gt_p_ss305.jpg`,
        },
        {
          title: 'AISI 316 Linear Grate (SS-415)',
          alt: 'AISI 316 linear floor grate, SS-415',
          image: `${COLLECTION_ASSET_PATH}gt_p_ss220.jpg`,
          filter: 'contrast(1.08)',
        },
        {
          title: 'PVD Satin Wall Dryer (SS-530)',
          alt: 'PVD satin wall dryer, SS-530',
          image: `${COLLECTION_ASSET_PATH}gt_p_ss101.jpg`,
          filter: 'sepia(0.14) brightness(1.04)',
        },
      ],
    },
  ];

  @ViewChild('stage', { static: true })
  private readonly stage!: ElementRef<HTMLElement>;
  @ViewChild('effectsCanvas', { static: true })
  private readonly effectsCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('cursorRing', { static: true })
  private readonly cursorRing!: ElementRef<HTMLElement>;

  private readonly platformId = inject(PLATFORM_ID);
  private readonly zone = inject(NgZone);
  private hoverRenderer: CollectionsHoverRenderer | null = null;
  private rendererGeneration = 0;
  private viewInitialized = false;
  private destroyed = false;
  private hasFinePointer = false;
  private prefersReducedMotion = false;
  private pointerInsideStage = false;
  private cursorFrameId: number | null = null;
  private targetX = 0;
  private targetY = 0;
  private cursorX = 0;
  private cursorY = 0;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.viewInitialized = true;
    this.hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.zone.runOutsideAngular(() => {
      this.stage.nativeElement.addEventListener('pointerenter', this.handleStagePointerEnter, {
        passive: true,
      });
      this.stage.nativeElement.addEventListener('pointermove', this.handleStagePointerMove, {
        passive: true,
      });
      this.stage.nativeElement.addEventListener('pointerleave', this.handleStagePointerLeave, {
        passive: true,
      });
    });
    this.syncRenderer();
  }

  ngOnChanges(): void {
    if (this.viewInitialized) this.syncRenderer();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.rendererGeneration += 1;
    this.stage.nativeElement.removeEventListener('pointerenter', this.handleStagePointerEnter);
    this.stage.nativeElement.removeEventListener('pointermove', this.handleStagePointerMove);
    this.stage.nativeElement.removeEventListener('pointerleave', this.handleStagePointerLeave);
    this.cancelCursorFrame();
    this.stopRenderer();
  }

  onCollectionEnter(index: number, theme: CollectionTheme, event: PointerEvent): void {
    if (!this.hasFinePointer || event.pointerType === 'touch') return;
    this.setActiveCollection(index, theme);
  }

  onCollectionLeave(index: number, event: PointerEvent): void {
    if (!this.hasFinePointer || event.pointerType === 'touch') return;

    const nextTarget = event.relatedTarget;
    if (nextTarget instanceof Element && nextTarget.closest(`[data-collection-index="${index}"]`)) {
      return;
    }
    if (this.activeCollectionIndex() === index) this.setActiveCollection(null, null);
  }

  scrollProducts(event: MouseEvent, direction: -1 | 1): void {
    const button = event.currentTarget;
    if (!(button instanceof HTMLElement)) return;

    const track = button.closest('.s3-carousel-wrap')?.querySelector<HTMLElement>('.s3-car-track');
    if (!track) return;

    const step = Math.max(68, track.clientWidth * 0.68);
    if (direction > 0 && track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction < 0 && track.scrollLeft <= 4) {
      track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: direction * step, behavior: 'smooth' });
    }
  }

  private readonly handleStagePointerEnter = (event: PointerEvent): void => {
    if (!this.hasFinePointer || event.pointerType === 'touch' || !this.active()) return;

    this.pointerInsideStage = true;
    this.targetX = event.clientX;
    this.targetY = event.clientY;
    this.cursorX = event.clientX;
    this.cursorY = event.clientY;
    this.updateCursorControl(event.target);
    this.zone.run(() => this.cursorVisible.set(true));
    this.paintCursor();
  };

  private readonly handleStagePointerMove = (event: PointerEvent): void => {
    if (!this.pointerInsideStage || event.pointerType === 'touch') return;
    this.targetX = event.clientX;
    this.targetY = event.clientY;
    this.updateCursorControl(event.target);
    if (this.prefersReducedMotion) {
      this.cursorX = event.clientX;
      this.cursorY = event.clientY;
      this.paintCursor();
      return;
    }
    this.scheduleCursorFrame();
  };

  private readonly handleStagePointerLeave = (): void => {
    this.pointerInsideStage = false;
    this.cancelCursorFrame();
    this.zone.run(() => {
      this.cursorVisible.set(false);
      this.cursorOverControl.set(false);
      this.setActiveCollection(null, null);
    });
  };

  private readonly animateCursor = (): void => {
    this.cursorFrameId = null;
    if (!this.pointerInsideStage || !this.cursorVisible()) return;

    const deltaX = this.targetX - this.cursorX;
    const deltaY = this.targetY - this.cursorY;
    this.cursorX += deltaX * 0.16;
    this.cursorY += deltaY * 0.16;
    this.paintCursor(deltaX, deltaY);

    if (Math.abs(deltaX) > 0.16 || Math.abs(deltaY) > 0.16) this.scheduleCursorFrame();
  };

  private syncRenderer(): void {
    this.stopRenderer();
    if (this.destroyed || !this.active() || !isPlatformBrowser(this.platformId)) return;

    const generation = this.rendererGeneration;
    void import('./collections-hover.renderer')
      .then(({ CollectionsHoverRenderer }) => {
        if (this.destroyed || !this.active() || generation !== this.rendererGeneration) return;

        const renderer = new CollectionsHoverRenderer({
          canvas: this.effectsCanvas.nativeElement,
          stage: this.stage.nativeElement,
          reducedMotion: this.prefersReducedMotion,
        });
        this.hoverRenderer = renderer;
        renderer.start();
        renderer.setActiveIndex(this.activeCollectionIndex());
      })
      .catch(() => undefined);
  }

  private stopRenderer(): void {
    this.rendererGeneration += 1;
    this.hoverRenderer?.destroy();
    this.hoverRenderer = null;
  }

  private setActiveCollection(index: number | null, theme: CollectionTheme | null): void {
    this.activeCollectionIndex.set(index);
    this.activeCollectionTheme.set(theme);
    this.hoverRenderer?.setActiveIndex(index);
  }

  private updateCursorControl(target: EventTarget | null): void {
    const isControl =
      target instanceof Element && Boolean(target.closest('a, button, .s3-mini-prod'));
    if (this.cursorOverControl() !== isControl) {
      this.zone.run(() => this.cursorOverControl.set(isControl));
    }
  }

  private scheduleCursorFrame(): void {
    if (this.cursorFrameId === null && this.pointerInsideStage) {
      this.cursorFrameId = window.requestAnimationFrame(this.animateCursor);
    }
  }

  private cancelCursorFrame(): void {
    if (this.cursorFrameId !== null && isPlatformBrowser(this.platformId)) {
      window.cancelAnimationFrame(this.cursorFrameId);
    }
    this.cursorFrameId = null;
  }

  private paintCursor(deltaX = 0, deltaY = 0): void {
    const cursor = this.cursorRing.nativeElement;
    const tiltX = Math.max(-30, Math.min(30, -deltaY * 0.5));
    const tiltY = Math.max(-30, Math.min(30, deltaX * 0.5));
    cursor.style.left = `${this.cursorX}px`;
    cursor.style.top = `${this.cursorY}px`;
    cursor.style.transform = `translate(-50%, -50%) perspective(240px) rotateX(${tiltX.toFixed(1)}deg) rotateY(${tiltY.toFixed(1)}deg)`;
  }
}
