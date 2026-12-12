import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';

interface NavigationItem {
  label: string;
  href: string | null;
  current?: boolean;
}

@Component({
  selector: 'app-site-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css',
})
export class SiteHeaderComponent {
  readonly scrolled = input(false);
  readonly menuOpen = signal(false);
  readonly searchOpen = signal(false);
  readonly searchStatus = signal('');
  readonly navigationItems: readonly NavigationItem[] = [
    { label: 'Home', href: '#hero', current: true },
    { label: 'Products', href: '#featured-products' },
    { label: 'Projects', href: null },
    { label: 'About', href: null },
    { label: 'Contact', href: null },
  ];

  private readonly document = inject(DOCUMENT);

  toggleMenu(): void {
    this.menuOpen.update((isOpen) => !isOpen);
    if (this.menuOpen()) this.searchOpen.set(false);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  toggleSearch(): void {
    this.searchOpen.update((isOpen) => !isOpen);
    this.searchStatus.set('');
    if (this.searchOpen()) this.menuOpen.set(false);
  }

  closeSearch(): void {
    this.searchOpen.set(false);
    this.searchStatus.set('');
  }

  searchPage(event: SubmitEvent, query: string): void {
    event.preventDefault();
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) {
      this.searchStatus.set('Enter a word to search these sections.');
      return;
    }

    const sections = Array.from(
      this.document.querySelectorAll<HTMLElement>('[data-search-content]'),
    );
    const match = sections.find((section) =>
      (section.textContent ?? '').toLocaleLowerCase().includes(normalizedQuery),
    );

    if (!match) {
      this.searchStatus.set('No match in the first two sections.');
      return;
    }

    match.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.closeSearch();
    this.closeMenu();
  }
}
