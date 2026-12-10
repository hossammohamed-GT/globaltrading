import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-scene-background',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './scene-background.component.html',
})
export class SceneBackgroundComponent {}
