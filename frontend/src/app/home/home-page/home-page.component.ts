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
import { FeaturedProductsComponent } from '../featured-products/featured-products.component';
import { HeroSectionComponent } from '../hero/hero-section.component';
import { SiteHeaderComponent } from '../header/site-header.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [FeaturedProductsComponent, HeroSectionComponent, SiteHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
})
export class HomePageComponent implements AfterViewInit, OnDestroy {
  readonly scrolled = signal(false);

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private scrollContainer: HTMLElement | null = null;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.scrollContainer = this.host.nativeElement.closest('.home-screen') as HTMLElement | null;
    this.scrollContainer?.addEventListener('scroll', this.updateScrolled, { passive: true });
    this.updateScrolled();
  }

  ngOnDestroy(): void {
    this.scrollContainer?.removeEventListener('scroll', this.updateScrolled);
    this.scrollContainer = null;
  }

  private readonly updateScrolled = (): void => {
    this.scrolled.set((this.scrollContainer?.scrollTop ?? 0) > 24);
  };
}
