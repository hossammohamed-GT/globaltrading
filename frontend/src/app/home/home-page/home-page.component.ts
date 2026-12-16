import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { CollectionsSectionComponent } from '../collections/collections-section.component';
import { FeaturedProductsComponent } from '../featured-products/featured-products.component';
import { HeroSectionComponent } from '../hero/hero-section.component';
import { SiteHeaderComponent } from '../header/site-header.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CollectionsSectionComponent,
    FeaturedProductsComponent,
    HeroSectionComponent,
    SiteHeaderComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
})
export class HomePageComponent implements AfterViewInit, OnDestroy {
  readonly active = signal(false);
  readonly scrolled = signal(false);

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private scrollContainer: HTMLElement | null = null;
  private visibilityObserver: MutationObserver | null = null;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.scrollContainer = this.host.nativeElement.closest('.home-screen') as HTMLElement | null;
    if (!this.scrollContainer) return;

    this.scrollContainer.addEventListener('scroll', this.updateScrolled, { passive: true });
    this.updateScrolled();
    this.updateActive();

    this.visibilityObserver = new MutationObserver(this.updateActive);
    this.visibilityObserver.observe(this.scrollContainer, {
      attributes: true,
      attributeFilter: ['class'],
    });
  }

  ngOnDestroy(): void {
    this.scrollContainer?.removeEventListener('scroll', this.updateScrolled);
    this.visibilityObserver?.disconnect();
    this.scrollContainer = null;
    this.visibilityObserver = null;
  }

  private readonly updateActive = (): void => {
    this.active.set(this.scrollContainer?.classList.contains('is-visible') ?? false);
  };

  private readonly updateScrolled = (): void => {
    this.scrolled.set((this.scrollContainer?.scrollTop ?? 0) > 24);
  };
}
