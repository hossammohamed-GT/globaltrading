import { Component, ElementRef, computed, output, signal, viewChild } from '@angular/core';
import { PRODUCT_CONCEPTS, ProductConcept, ConceptCategory } from './concepts';

@Component({ selector: 'app-concept-selection', templateUrl: './products.html', styleUrl: './products.css' })
export class ConceptSelection {
  readonly briefRequested = output<string>();
  protected readonly categories = ['All concepts', 'Mixers', 'Showers', 'Spaces'] as const;
  protected readonly category = signal<ConceptCategory | 'All concepts'>('All concepts');
  protected readonly filtered = computed(() => PRODUCT_CONCEPTS.filter(item => this.category() === 'All concepts' || item.category === this.category()));
  protected readonly selected = signal<ProductConcept | null>(null);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('conceptDialog');

  filterBy(category: ConceptCategory): void { this.category.set(category); }

  protected preview(item: ProductConcept): void {
    this.selected.set(item);
    this.dialog().nativeElement.showModal();
  }

  protected close(): void { this.dialog().nativeElement.close(); }

  protected addToBrief(): void {
    const item = this.selected();
    this.close();
    if (item) this.briefRequested.emit(item.name);
  }
}
