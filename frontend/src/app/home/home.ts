import { Component, input } from '@angular/core';
import { HomeHero } from './hero';
import { MaterialWorlds } from './worlds';
import { BrandDiscovery } from './brands';
import { ConceptSelection } from './products';
import { ProjectContact } from './project-contact';

@Component({
  selector: 'app-home',
  imports: [HomeHero, MaterialWorlds, BrandDiscovery, ConceptSelection, ProjectContact],
  template: `
    <app-home-hero [ready]="ready()" />
    <app-material-worlds (categoryRequested)="selection.filterBy($event)" />
    <app-brand-discovery />
    <app-concept-selection #selection (briefRequested)="project.openBrief($event)" />
    <app-project-contact #project />
  `,
})
export class Home {
  readonly ready = input(false);
}
