import { Component, computed, effect, input, signal } from '@angular/core';
import { CategoryMark } from './category-mark';
import { ProductReference, SHOWROOM_CATEGORIES } from './showroom-data';

@Component({
  selector: 'app-reference-image',
  imports: [CategoryMark],
  template: `
    <div class="reference-image" [class.failed]="failed()">
      <div class="image-fallback" aria-hidden="true"><app-category-mark [kind]="mark()" /><span>{{ product().code || product().brand }}</span></div>
      @if (!failed()) {<img [src]="product().image" [alt]="product().name + ' — manufacturer reference image'" loading="lazy" decoding="async" referrerpolicy="no-referrer" (load)="loaded.set(true)" (error)="failed.set(true)" [class.loaded]="loaded()">}
      @if (failed()) {<span class="image-note">Source image unavailable</span>}
    </div>`,
  styles: `:host{display:block;height:100%}.reference-image{position:relative;width:100%;height:100%;min-height:170px;overflow:hidden;background:#f5f5f2;color:#5c6b73}.image-fallback{position:absolute;inset:18%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}.image-fallback app-category-mark{width:65%;max-width:170px;opacity:.6}.image-fallback>span{font-size:10px;letter-spacing:.16em}.image-note{position:absolute;bottom:16px;left:0;right:0;text-align:center;font-size:9px}img{position:relative;display:block;width:100%;height:100%;object-fit:contain;opacity:0;background:white;padding:28px}img.loaded{opacity:1}`,
})
export class ReferenceImage {
  constructor() { effect(() => { this.product(); this.failed.set(false); this.loaded.set(false); }); }
  readonly product = input.required<ProductReference>();
  protected readonly failed = signal(false);
  protected readonly loaded = signal(false);
  protected readonly mark = computed(() => SHOWROOM_CATEGORIES.find(category => category.id === this.product().category)?.mark ?? 'tap');
}
