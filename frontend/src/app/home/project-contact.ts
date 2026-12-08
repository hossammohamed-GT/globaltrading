import { Component, DestroyRef, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { ArchitecturalMark } from './architectural-mark';

@Component({
  selector: 'app-project-contact',
  imports: [ArchitecturalMark],
  templateUrl: './project-contact.html',
  styleUrl: './project-contact.css',
})
export class ProjectContact {
  readonly compact = input(false);
  readonly hideTrigger = input(false);
  protected readonly inspiration = signal('');
  protected readonly downloaded = signal(false);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('brief');
  private downloadUrl?: string;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.downloadUrl) URL.revokeObjectURL(this.downloadUrl);
    });
  }

  openBrief(inspiration = ''): void {
    this.inspiration.set(inspiration);
    this.downloaded.set(false);
    this.dialog().nativeElement.showModal();
  }

  protected close(): void { this.dialog().nativeElement.close(); }

  protected download(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const content = [
      'GLOBAL TRADING — PROJECT BRIEF DRAFT',
      'Prepared locally in the homepage prototype. Not submitted or received by Global Trading.',
      '',
      `Project: ${String(data.get('project') ?? '').trim()}`,
      `Project type: ${String(data.get('type') ?? '')}`,
      `Saved references: ${this.inspiration() || 'Not selected'}`,
      '', 'Requirements:', String(data.get('requirements') ?? '').trim(),
      '',
      'Reference imagery is not a confirmed manufacturer specification. Product selection, sourcing, pricing and technical suitability require staff review.',
    ].join('\n');
    if (this.downloadUrl) URL.revokeObjectURL(this.downloadUrl);
    this.downloadUrl = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = this.downloadUrl;
    link.download = 'global-trading-project-brief.txt';
    link.click();
    this.downloaded.set(true);
  }
}
