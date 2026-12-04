import { Component, input, output } from '@angular/core';

@Component({ selector: 'app-site-footer', templateUrl: './site-footer.html', styleUrl: './site-footer.css' })
export class SiteFooter {
  readonly introducing = input(false);
  readonly replayRequested = output<void>();
}
