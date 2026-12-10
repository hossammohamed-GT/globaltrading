import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  Renderer2,
  inject,
} from '@angular/core';
import { FinalScreenComponent } from './components/final-screen/final-screen.component';
import { LoadingStageComponent } from './components/loading-stage/loading-stage.component';
import { SceneBackgroundComponent } from './components/scene-background/scene-background.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FinalScreenComponent,
    LoadingStageComponent,
    SceneBackgroundComponent,
  ],
  templateUrl: './app.html',
})
export class AppComponent implements AfterViewInit, OnDestroy {
  animationRun = 0;
  brandRevealed = false;
  completionActive = false;
  stageExiting = false;
  stageHidden = false;
  finalVisible = false;
  replayVisible = false;

  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly renderer = inject(Renderer2);
  private readonly zone = inject(NgZone);
  private startupTimeoutId: number | null = null;
  private finishTimeoutId: number | null = null;
  private timelineTimeoutIds: number[] = [];
  private removeWindowLoadListener: (() => void) | null = null;
  private destroyed = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const view = this.document.defaultView;
    if (!view) return;

    const startOnLoad = (): void => this.startExperience();

    if (this.document.readyState === 'complete') {
      this.startupTimeoutId = this.zone.runOutsideAngular(() =>
        view.setTimeout(() => {
          this.startupTimeoutId = null;
          startOnLoad();
        }, 0),
      );
      return;
    }

    this.zone.runOutsideAngular(() =>
      view.addEventListener('load', startOnLoad, { once: true }),
    );
    this.removeWindowLoadListener = () =>
      view.removeEventListener('load', startOnLoad);
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.removeWindowLoadListener?.();
    this.clearTimers();
  }

  replay(): void {
    this.startExperience();
  }

  private startExperience(): void {
    if (this.destroyed || !isPlatformBrowser(this.platformId)) return;

    const view = this.document.defaultView;
    if (!view) return;

    this.clearTimers();

    this.zone.run(() => {
      this.renderer.removeClass(this.document.body, 'loaded');
      this.stageExiting = false;
      this.stageHidden = false;
      this.finalVisible = false;
      this.replayVisible = false;
      this.completionActive = false;
      this.brandRevealed = false;
      this.animationRun += 1;

      this.timelineTimeoutIds.push(
        this.schedule(() => {
          this.brandRevealed = true;
        }, 720),
      );
      this.timelineTimeoutIds.push(
        this.schedule(() => this.completeLoading(), 6200),
      );
    });
  }

  private completeLoading(): void {
    if (this.destroyed) return;

    this.completionActive = true;
    this.finishTimeoutId = this.schedule(() => {
      this.finishTimeoutId = null;
      this.renderer.addClass(this.document.body, 'loaded');
      this.stageExiting = true;

      this.timelineTimeoutIds.push(
        this.schedule(() => {
          this.finalVisible = true;
          this.replayVisible = true;
        }, 420),
      );
      this.timelineTimeoutIds.push(
        this.schedule(() => {
          this.stageHidden = true;
        }, 1200),
      );
    }, 400);
  }

  private schedule(callback: () => void, delay: number): number {
    const view = this.document.defaultView;
    if (!view) return -1;

    return this.zone.runOutsideAngular(() =>
      view.setTimeout(() => {
        if (!this.destroyed) this.zone.run(callback);
      }, delay),
    );
  }

  private clearTimers(): void {
    const view = this.document.defaultView;
    if (!view) return;

    if (this.startupTimeoutId !== null) {
      view.clearTimeout(this.startupTimeoutId);
      this.startupTimeoutId = null;
    }
    if (this.finishTimeoutId !== null) {
      view.clearTimeout(this.finishTimeoutId);
      this.finishTimeoutId = null;
    }
    for (const timerId of this.timelineTimeoutIds) {
      view.clearTimeout(timerId);
    }
    this.timelineTimeoutIds = [];
  }
}
