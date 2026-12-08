import { Component, computed, model, output, signal } from '@angular/core';
import { CategoryMark } from './category-mark';
import { ReferenceImage } from './reference-image';
import { BrandFilter, CategoryId, ProductReference, SHOWROOM_CATEGORIES, selectReferences } from './showroom-data';

@Component({
  selector: 'app-showroom-discovery',
  imports: [CategoryMark, ReferenceImage],
  templateUrl: './showroom-discovery.html',
  styleUrls: ['./showroom-discovery.css', './showroom-products.css'],
})
export class ShowroomDiscovery {
  readonly brand = model<BrandFilter>('All');
  readonly shortlist = model<readonly string[]>([]);
  readonly detailRequested = output<ProductReference>();
  readonly categorySelected = output<CategoryId>();
  protected readonly category = signal<CategoryId>('all');
  protected readonly filters = ['All', 'LUFLY', 'DEANTE'] as const;
  protected readonly categories = SHOWROOM_CATEGORIES;
  protected readonly availableCategories = computed(() => this.categories.filter(category => this.brand() === 'All' || !!category.sources[this.brand() as 'LUFLY' | 'DEANTE']));
  protected readonly products = computed(() => selectReferences(this.brand(), this.category()));
  protected readonly selectedCategory = computed(() => this.categories.find(category => category.id === this.category()));
  protected readonly sourceLinks = computed(() => {
    const sources = this.selectedCategory()?.sources ?? { LUFLY: 'https://lufly.tr/en/products', DEANTE: 'https://deante.net/' };
    return Object.entries(sources).filter(([brand]) => this.brand() === 'All' || this.brand() === brand);
  });

  protected setBrand(brand: BrandFilter): void {
    this.brand.set(brand);
    if (brand !== 'All' && this.selectedCategory() && !this.selectedCategory()!.sources[brand]) this.chooseCategory('all');
  }

  protected chooseCategory(id: CategoryId): void {
    this.category.set(id);
    this.categorySelected.emit(id);
  }

  protected toggle(id: string): void {
    this.shortlist.update(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]);
  }

  resetCategory(): void { this.chooseCategory('all'); }
}
