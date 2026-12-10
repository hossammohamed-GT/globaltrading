import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';

@Component({
  selector: 'app-final-screen',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './final-screen.component.html',
})
export class FinalScreenComponent {
  @Input() visible = false;
  @Input() replayVisible = false;
  @Output() readonly replay = new EventEmitter<void>();
}
