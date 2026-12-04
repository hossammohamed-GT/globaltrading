import { Component, signal } from '@angular/core';

@Component({ selector: 'app-brand-discovery', templateUrl: './brands.html', styleUrl: './brands.css' })
export class BrandDiscovery {
  protected readonly selected = signal<'LUFLY' | 'DEANTE'>('LUFLY');
}
