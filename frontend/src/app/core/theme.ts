import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class Theme {
  private readonly document = inject(DOCUMENT);
  readonly mode = signal<ThemeMode>(this.initialMode());

  constructor() {
    this.apply(this.mode());
  }

  toggle(): void {
    const mode = this.mode() === 'light' ? 'dark' : 'light';
    this.mode.set(mode);
    this.apply(mode);
    try {
      this.document.defaultView?.localStorage.setItem('gt-theme', mode);
    } catch {
      // Theme switching also works without storage.
    }
  }

  private initialMode(): ThemeMode {
    const view = this.document.defaultView;
    try {
      const saved = view?.localStorage.getItem('gt-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Use the current document or system preference.
    }
    const initial = this.document.documentElement.dataset['theme'];
    if (initial === 'light' || initial === 'dark') return initial;
    return view?.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private apply(mode: ThemeMode): void {
    this.document.documentElement.dataset['theme'] = mode;
    this.document.documentElement.style.colorScheme = mode;
  }
}
