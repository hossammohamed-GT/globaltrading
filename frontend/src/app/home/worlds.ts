import { Component, output } from '@angular/core';
import { ConceptCategory } from './concepts';

@Component({ selector: 'app-material-worlds', templateUrl: './worlds.html', styleUrl: './worlds.css' })
export class MaterialWorlds {
  readonly categoryRequested = output<ConceptCategory>();
}
