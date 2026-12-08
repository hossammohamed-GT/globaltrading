import { Component, DestroyRef, computed, ElementRef, NgZone, afterNextRender, effect, inject, input, signal, viewChild } from '@angular/core';
import { ProjectContact } from './project-contact';
import { ShowroomDiscovery } from './showroom-discovery';
import { ReferenceImage } from './reference-image';
import { Brand, BrandFilter, CategoryId, ProductReference, PRODUCT_REFERENCES } from './showroom-data';

@Component({
  selector: 'app-home',
  imports: [ProjectContact, ShowroomDiscovery, ReferenceImage],
  templateUrl: './home.html',
  styleUrls: ['./home.css', './home-controls.css', './home-details.css', './home-dialog.css', './home-atmosphere.css'],
})
export class Home {
  readonly ready = input(false);
  protected readonly category = signal<CategoryId>('all');
  protected readonly filterBrand = signal<BrandFilter>('All');
  protected readonly shortlist = signal<readonly string[]>([]);
  protected readonly savedProducts = computed(() => PRODUCT_REFERENCES.filter(product => this.shortlist().includes(product.id)));
  protected readonly detail = signal<ProductReference | null>(null);
  private readonly detailDialog = viewChild.required<ElementRef<HTMLDialogElement>>('productDialog');
  private readonly contact = viewChild.required(ProjectContact);
  private readonly discovery = viewChild.required(ShowroomDiscovery);
  private detailTrigger?: HTMLElement;

  protected browseBrand(brand: Brand): void {
    this.filterBrand.set(brand);
    this.discovery().resetCategory();
    this.jump('categories');
  }

  protected openDetail(product: ProductReference): void {
    this.detailTrigger = document.activeElement as HTMLElement;
    this.detail.set(product);
    this.detailDialog().nativeElement.showModal();
  }

  protected closeDetail(): void { this.detailDialog().nativeElement.close(); }
  protected detailClosed(): void { this.detailTrigger?.focus({ preventScroll: true }); }

  protected toggleSaved(id: string): void {
    this.shortlist.update(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]);
  }

  protected prepareBrief(): void {
    const inspiration = this.savedProducts().map(product => `${product.brand} — ${product.name}${product.code ? ' / ' + product.code : ''} — ${product.source}`).join('\n');
    this.contact().openBrief(inspiration);
  }
  protected readonly simple = signal(false);
  protected readonly reduced = signal(false);
  protected readonly mediaFailed = signal(false);
  private readonly root = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private frame = 0;
  private visible = true;
  private connected = false;
  private offsets: number[] = [];
  private readonly cleanup: (() => void)[] = [];

  constructor() {
    afterNextRender(() => this.zone.runOutsideAngular(() => this.initialize()));
    effect(() => {
      this.ready(); this.simple(); this.reduced(); this.mediaFailed();
      if (this.connected) this.invalidate();
    });
    this.destroyRef.onDestroy(() => {
      cancelAnimationFrame(this.frame);
      this.cleanup.forEach(dispose => dispose());
    });
  }

  protected jump(id: string): void {
    this.root.nativeElement.querySelector<HTMLElement>(`#${id}`)?.scrollIntoView({ behavior: this.reduced() || this.simple() ? 'instant' : 'smooth', block: 'start' });
  }

  private initialize(): void {
    if (!window.matchMedia || !window.IntersectionObserver || !window.ResizeObserver) { this.simple.set(true); return; }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => { this.reduced.set(preference.matches); this.invalidate(); };
    update();
    if (connection?.saveData) this.simple.set(true);
    const measure = () => {
      this.offsets = [...this.root.nativeElement.querySelectorAll<HTMLElement>('.journey-chapter')].map(el => el.getBoundingClientRect().top + scrollY - (innerWidth <= 760 ? 84 : 100));
      this.invalidate();
    };
    const scroll = () => this.invalidate();
    const visibility = () => {
      if (document.hidden) { cancelAnimationFrame(this.frame); this.frame = 0; }
      else this.invalidate();
    };
    const observer = new IntersectionObserver(entries => { this.visible = entries.some(entry => entry.isIntersecting); this.invalidate(); });
    observer.observe(this.root.nativeElement);
    const resize = new ResizeObserver(measure);
    resize.observe(this.root.nativeElement);
    preference.addEventListener('change', update);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    document.addEventListener('visibilitychange', visibility);
    this.cleanup.push(() => {
      observer.disconnect(); resize.disconnect();
      preference.removeEventListener('change', update);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', measure);
      document.removeEventListener('visibilitychange', visibility);
    });
    this.connected = true;
    measure();
  }

  private invalidate(): void {
    if (this.frame || !this.visible || document.hidden || this.destroyRef.destroyed) return;
    this.zone.runOutsideAngular(() => {
      this.frame = requestAnimationFrame(() => {
        this.frame = 0;
        if (!this.visible || document.hidden || this.destroyRef.destroyed) return;
        let progress = 0;
        for (let i = 0; i < this.offsets.length - 1; i++) {
          if (scrollY >= this.offsets[i]) progress = i + Math.min(1, (scrollY - this.offsets[i]) / Math.max(1, this.offsets[i + 1] - this.offsets[i]));
        }
        const still = this.reduced() || this.simple() || !this.ready();
        const stage = this.root.nativeElement;
        stage.style.setProperty('--scene-scale', String(still ? 1 : 1 + Math.min(progress, 1) * .055));
        stage.style.setProperty('--scene-x', `${still ? 0 : Math.sin(progress * 1.1) * -2}%`);
        stage.style.setProperty('--scene-y', `${still ? 0 : Math.min(progress, 1) * -18}px`);
        stage.setAttribute('data-scene-progress', progress.toFixed(3));
      });
    });
  }
}
