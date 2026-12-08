import { Component, DestroyRef, computed, ElementRef, NgZone, afterNextRender, effect, inject, input, signal, viewChild } from '@angular/core';
import { Theme } from '../core/theme';
import { ProjectContact } from './project-contact';
import { ArchitecturalMark } from './architectural-mark';
import { ShowroomDiscovery } from './showroom-discovery';
import { ReferenceImage } from './reference-image';
import { Brand, BrandFilter, CategoryId, ProductReference, PRODUCT_REFERENCES } from './showroom-data';
import type { ImmersiveWorld, Finish, WorldState } from './immersive/world';

@Component({
  selector: 'app-home',
  imports: [ProjectContact, ArchitecturalMark, ShowroomDiscovery, ReferenceImage],
  templateUrl: './home.html',
  styleUrls: ['./home.css', './home-controls.css', './home-details.css', './home-dialog.css'],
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
  protected readonly status = signal<'loading' | 'ready' | 'fallback'>('loading');
  protected readonly simple = signal(false);
  protected readonly paused = signal(false);
  protected readonly reduced = signal(false);
  protected readonly finish = signal<Finish>('silver');
  protected readonly exploded = signal(false);
  protected readonly finishes = ['silver', 'champagne', 'graphite'] as const;
  private readonly theme = inject(Theme);
  private readonly root = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('worldCanvas');
  private world?: ImmersiveWorld;
  private progress = 0;
  private desired = 0;
  private frame = 0;
  private lastFrameTime = 0;
  private visible = true;
  private initialized = false;
  private connected = false;
  private interactionUntil = 0;
  private lost = false;
  private sectionOffsets: number[] = [];
  private readonly cleanup: (() => void)[] = [];

  constructor() {
    afterNextRender(() => this.zone.runOutsideAngular(() => this.initialize()));
    effect(() => {
      this.theme.mode(); this.finish(); this.exploded(); this.simple(); this.paused(); this.ready(); this.filterBrand(); this.category();
      this.interactionUntil = performance.now() + 420;
      if (this.ready() && this.connected && !this.initialized && !this.simple()) this.zone.runOutsideAngular(() => this.loadWorld());
      this.invalidate();
    });
    this.destroyRef.onDestroy(() => {
      cancelAnimationFrame(this.frame);
      this.cleanup.forEach(cleanup => cleanup());
      this.world?.dispose();
    });
  }

  protected toggleSimple(): void {
    this.simple.update(value => !value);
    if (!this.simple() && !this.world && !this.lost) { this.initialized = false; this.zone.runOutsideAngular(() => this.loadWorld()); }
  }

  protected jump(id: string): void {
    this.root.nativeElement.querySelector<HTMLElement>(`#${id}`)?.scrollIntoView({ behavior: this.reduced() ? 'instant' : 'smooth', block: 'start' });
  }

  private initialize(): void {
    if (!window.matchMedia || !window.IntersectionObserver) { this.status.set('fallback'); return; }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const updatePreference = () => { this.reduced.set(preference.matches); this.invalidate(); };
    updatePreference();
    const measure = () => {
      this.sectionOffsets = [...this.root.nativeElement.querySelectorAll<HTMLElement>('.journey-chapter')].map(section => section.getBoundingClientRect().top + window.scrollY - (window.innerWidth <= 760 ? 84 : 100));
      this.world?.resize();
      scroll();
    };
    const scroll = () => {
      const y = window.scrollY;
      let p = 0;
      for (let i = 0; i < this.sectionOffsets.length - 1; i++) {
        if (y >= this.sectionOffsets[i]) p = i + Math.min(1, (y - this.sectionOffsets[i]) / Math.max(1, this.sectionOffsets[i + 1] - this.sectionOffsets[i]));
      }
      this.desired = Math.max(0, Math.min(5, p));
      this.invalidate();
    };
    const observer = new IntersectionObserver(entries => {
      this.visible = entries.some(entry => entry.isIntersecting);
      this.invalidate();
    });
    observer.observe(this.root.nativeElement);
    const visibility = () => {
      if (document.hidden) { cancelAnimationFrame(this.frame); this.frame = 0; }
      else this.invalidate();
    };
    const onLost = (event: Event) => {
      event.preventDefault();
      this.lost = true;
      cancelAnimationFrame(this.frame); this.frame = 0;
      this.status.set('fallback');
    };
    const onRestored = () => {
      this.world?.dispose(); this.world = undefined;
      this.lost = false; this.initialized = false;
      this.loadWorld();
    };
    const canvas = this.canvas().nativeElement;
    canvas.addEventListener('webglcontextlost', onLost);
    this.canvas().nativeElement.addEventListener('webglcontextrestored', onRestored);
    preference.addEventListener('change', updatePreference);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    document.addEventListener('visibilitychange', visibility);
    this.cleanup.push(() => {
      observer.disconnect();
      preference.removeEventListener('change', updatePreference);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', measure);
      document.removeEventListener('visibilitychange', visibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
    });
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(this.root.nativeElement);
    this.cleanup.push(() => resizeObserver.disconnect());
    measure();
    if (connection?.saveData) { this.simple.set(true); this.status.set('fallback'); }
    this.connected = true;
    if (this.ready() && !this.simple()) this.loadWorld();
  }

  private async loadWorld(): Promise<void> {
    if (this.initialized || this.destroyRef.destroyed) return;
    this.initialized = true;
    this.status.set('loading');
    try {
      const { ImmersiveWorld } = await import('./immersive/world');
      if (this.destroyRef.destroyed) return;
      const hardware = navigator as Navigator & { deviceMemory?: number };
      const lowPower = window.innerWidth < 900 || (hardware.deviceMemory ?? 8) <= 4;
      this.world = new ImmersiveWorld(this.canvas().nativeElement, lowPower);
      this.world.resize();
      this.status.set('ready');
      this.invalidate();
    } catch {
      this.status.set('fallback');
      this.world?.dispose(); this.world = undefined;
    }
  }

  private invalidate(): void {
    if (this.frame || !this.world || this.lost || this.simple() || !this.visible || this.destroyRef.destroyed || document.hidden) return;
    this.zone.runOutsideAngular(() => {
      this.frame = requestAnimationFrame(timestamp => {
        this.frame = 0;
        if (this.destroyRef.destroyed || document.hidden || this.simple() || !this.visible) return;
        const elapsed = this.lastFrameTime ? Math.min(250, timestamp - this.lastFrameTime) : 100;
        this.lastFrameTime = timestamp;
        if (!this.paused()) {
          const delta = this.desired - this.progress;
          this.progress = this.reduced() || Math.abs(delta) < .002 ? this.desired : this.progress + delta * (1 - Math.exp(-elapsed / 95));
        }
        const state: WorldState = {
          progress: this.progress, theme: this.theme.mode(), finish: this.finish(),
          exploded: this.exploded(), category: this.category(), reduced: this.reduced(),
        };
        try { this.world!.render(state); }
        catch { this.status.set('fallback'); return; }
        if ((!this.paused() && Math.abs(this.desired - this.progress) > .002) || performance.now() < this.interactionUntil) this.invalidate();
      });
    });
  }
}
