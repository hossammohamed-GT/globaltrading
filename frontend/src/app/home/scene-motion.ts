import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

@Directive({ selector: '[cinematicScene]' })
export class SceneMotion {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.connect());
  }

  private connect(): void {
    const node = this.element.nativeElement;
    if (!window.matchMedia || !window.IntersectionObserver) return;
    const media = window.matchMedia('(min-width: 1000px) and (prefers-reduced-motion: no-preference)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let frame = 0;
    let active = false;
    let visible = false;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const distance = Math.max(1, node.offsetHeight - innerHeight + 116);
      node.style.setProperty('--scene-progress', String(Math.max(0, Math.min(1, (100 - rect.top) / distance))));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const sync = () => {
      const enabled = media.matches && !connection?.saveData;
      node.classList.toggle('is-scroll-scene', enabled);
      const next = enabled && visible && !document.hidden;
      if (next !== active) {
        active = next;
        if (active) window.addEventListener('scroll', schedule, { passive: true });
        else window.removeEventListener('scroll', schedule);
      }
      if (enabled) schedule();
      else node.style.removeProperty('--scene-progress');
    };
    const observer = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      sync();
    });
    observer.observe(node);
    media.addEventListener('change', sync);
    window.addEventListener('resize', sync, { passive: true });
    document.addEventListener('visibilitychange', sync);
    sync();
    this.destroyRef.onDestroy(() => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', sync);
      document.removeEventListener('visibilitychange', sync);
      media.removeEventListener('change', sync);
    });
  }
}
