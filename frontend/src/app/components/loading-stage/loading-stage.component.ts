import {
  ChangeDetectionStrategy,
  Component,
  Input,
} from '@angular/core';
import { LogoAssemblyComponent } from '../logo-assembly/logo-assembly.component';

@Component({
  selector: 'app-loading-stage',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LogoAssemblyComponent],
  templateUrl: './loading-stage.component.html',
})
export class LoadingStageComponent {
  @Input() animationRun = 0;
  @Input() brandRevealed = false;
  @Input() completionActive = false;
  @Input() exiting = false;
  @Input() stageHidden = false;
}
