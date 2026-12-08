import { Component, input } from '@angular/core';

@Component({
  selector: 'app-category-mark',
  template: `<svg viewBox="0 0 120 100" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    @switch (kind()) {
      @case ('basin') {<path d="M14 40h92c-2 25-17 37-46 37S16 65 14 40Z"/><ellipse cx="60" cy="40" rx="46" ry="8"/><path d="M31 45c10 12 48 12 58 0M58 25v-9h15v17M21 83h78"/>}
      @case ('tap') {<path d="M49 83V32a16 16 0 0 1 16-16h19v10H66a6 6 0 0 0-6 6v51M42 83h25M83 16v15M56 45h19v6H60M72 45V31"/><path d="M82 42v13m5-11v9M32 89h50" stroke-opacity=".4"/>}
      @case ('shower') {<path d="M43 88V21a8 8 0 0 1 8-8h30v12M65 27h32l-5 7H70Z M43 61h15v9H43M52 66h15c14 0 18 21 6 21S60 73 67 68"/><path d="M71 43v10m10-10v14m10-14v10" stroke-dasharray="2 4"/>}
      @case ('bath') {<path d="M12 48h96l-10 26H24Zm12 26-4 10m78-10 4 10M24 46V27a10 10 0 0 1 20 0v7M38 34h13M71 38V24m-5 7h10"/><path d="M18 55h84" stroke-opacity=".4"/>}
      @case ('toilet') {<path d="M34 18h26v37H24V42h64c2 18-8 28-24 30l-3 13H39l-6-19M25 42h64M39 85h24M44 29h8"/><ellipse cx="70" cy="43" rx="18" ry="4"/>}
      @case ('kitchen') {<path d="M11 46h98v39H11ZM21 54h48v23H21Zm59 0h20m-20 8h20m-20 8h20M38 46V25a14 14 0 0 1 28 0v8M60 33h12"/>}
      @default {<path d="M18 33h84M25 33v40h70V33M25 40h70M54 40v44h31V40M60 47v28m7-28v28m7-28v28"/><circle cx="18" cy="33" r="4"/><circle cx="102" cy="33" r="4"/>}
    }
  </svg>`,
  styles: ':host{display:block}svg{display:block;width:100%;height:100%}',
})
export class CategoryMark { readonly kind = input('basin'); }
