import { Component, DestroyRef, ElementRef, inject, output, signal, viewChild } from '@angular/core';

/**
 * Liquid intro — the owner-supplied `global_trading_liquid_intro_clean.html`
 * merged into the Angular app as a standalone component. The HTML structure,
 * CSS and the canvas/intro engine are ported verbatim from the Drive source;
 * only the wiring (finish/reveal hand-off, disposal, reduced-motion guards)
 * follows the app's existing intro contract.
 */
@Component({
  selector: 'app-liquid-intro',
  host: { '[class.is-revealing]': 'revealingPage()' },
  templateUrl: './liquid-intro.html',
  styleUrls: ['./liquid-intro.css', './liquid-intro-responsive.css'],
})
export class LiquidIntro {
  readonly done = output<boolean>();
  readonly revealing = output<void>();
  protected readonly revealingPage = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  private readonly sceneFrame = viewChild.required<ElementRef<HTMLElement>>('sceneFrame');
  private readonly sceneInnerStage = viewChild.required<ElementRef<HTMLElement>>('sceneInnerStage');
  private readonly liquidCanvas = viewChild.required<ElementRef<HTMLCanvasElement>>('liquidCanvas');
  private readonly portraitCanvas = viewChild.required<ElementRef<HTMLCanvasElement>>('portraitLiquidCanvas');
  private readonly logoStage = viewChild.required<ElementRef<HTMLElement>>('logoStage');
  private readonly logoFullLock = viewChild.required<ElementRef<HTMLImageElement>>('logoFullLock');
  private readonly titleGlobal = viewChild.required<ElementRef<HTMLElement>>('titleGlobal');
  private readonly subtitleUae = viewChild.required<ElementRef<HTMLElement>>('subtitleUae');
  private readonly loaderOverlay = viewChild.required<ElementRef<HTMLElement>>('loaderOverlay');
  private readonly loaderFill = viewChild.required<ElementRef<HTMLElement>>('loaderFill');
  private readonly loaderPercent = viewChild.required<ElementRef<HTMLElement>>('loaderPercent');
  private readonly revealRing = viewChild.required<ElementRef<HTMLElement>>('revealRing');

  private liquidAnimId = 0;
  private loaderAnimId = 0;
  private revealAnimId = 0;
  private lastRenderTime = 0;
  private introTimers: number[] = [];
  private introWaveStart = 0;
  private finished = false;
  private cleanup: (() => void)[] = [];
  private readonly id = Math.random().toString(36).slice(2, 8);

  constructor() {
    // Defer the start to a macrotask so SSR/hydration can settle before the
    // rAF loops and timers attach; afterNextRender can fire during the initial
    // server render and lose the animation to a premature teardown.
    setTimeout(() => this.start(), 0);
    this.destroyRef.onDestroy(() => this.dispose());
  }

  finish(force = false): void {
    if (this.finished || this.destroyRef.destroyed) return;
    this.finished = true;
    const moveFocus = force || this.host.nativeElement.contains(document.activeElement);
    this.dispose();
    this.done.emit(moveFocus);
  }

  private start(): void {
    if (!window.matchMedia) { this.finish(); return; }
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) document.documentElement.dataset['effects'] = 'minimal';
    if (preference.matches || connection?.saveData || !this.host.nativeElement.animate) { this.finish(); return; }
    const exit = () => { this.finish(); };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') this.finish(true); };
    const onPreference = () => { if (preference.matches) this.finish(); };
    const onVisibility = () => { if (document.hidden) this.finish(); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVisibility);
    preference.addEventListener('change', onPreference);
    window.addEventListener('resize', exit, { passive: true });
    this.cleanup.push(() => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVisibility);
      preference.removeEventListener('change', onPreference);
      window.removeEventListener('resize', exit);
    });
    this.introTimers.push(window.setTimeout(exit, 10000));
    // The title and subtitle are now <span> elements, not <img> — only
    // call decode() on actual image elements so the promise doesn't reject
    // and skip play().
    const images = [...this.host.nativeElement.querySelectorAll<HTMLImageElement>('.scene-base, .logo-piece, .logo-full-lock, .panel-wrap img')];
    Promise.all(images.map(image => image.decode())).then(() => {
      if (this.finished || this.destroyRef.destroyed) return;
      this.play();
    }).catch(err => {
      exit();
    });
  }

  private play(): void {
    const sceneFrame = this.sceneFrame().nativeElement;
    const sceneInnerStage = this.sceneInnerStage().nativeElement;
    const liquidCanvas = this.liquidCanvas().nativeElement;
    const lctx = liquidCanvas.getContext('2d')!;
    const portraitCanvas = this.portraitCanvas().nativeElement;
    const pctx = portraitCanvas.getContext('2d')!;
    const root = this.host.nativeElement;
    const panels = Array.from(root.querySelectorAll<HTMLElement>('.panel-wrap'));
    const logoStage = this.logoStage().nativeElement;
    const logoPieces = Array.from(root.querySelectorAll<HTMLImageElement>('.logo-piece'));
    const logoFullLock = this.logoFullLock().nativeElement;
    const titleGlobal = this.titleGlobal().nativeElement;
    const subtitleUae = this.subtitleUae().nativeElement;
    const loaderOverlay = this.loaderOverlay().nativeElement;
    const loaderFill = this.loaderFill().nativeElement;
    const loaderPercent = this.loaderPercent().nativeElement;

    const RIBBON_CTRL: ReadonlyArray<readonly [number, number]> = [
      [0.42, 0.00], [0.21, 0.08], [0.08, 0.25], [0.04, 0.45], [0.14, 0.61],
      [0.36, 0.72], [0.64, 0.74], [0.88, 0.64], [0.97, 0.48], [0.91, 0.34],
    ];
    const PORTRAIT_CTRL: ReadonlyArray<readonly [number, number]> = [
      [0.34, 0.02], [0.10, 0.14], [0.04, 0.34], [0.12, 0.56], [0.42, 0.69],
      [0.78, 0.67], [0.96, 0.49], [0.92, 0.28], [0.74, 0.14],
    ];

    const sampleSpline = (ctrl: ReadonlyArray<readonly [number, number]>, t: number): { x: number; y: number } => {
      const n = ctrl.length - 1;
      const scaled = Math.max(0, Math.min(1, t)) * n;
      const idx = Math.min(n - 1, Math.floor(scaled));
      const f = scaled - idx;
      const p0 = ctrl[Math.max(0, idx - 1)];
      const p1 = ctrl[idx];
      const p2 = ctrl[Math.min(n, idx + 1)];
      const p3 = ctrl[Math.min(n, idx + 2)];
      const f2 = f * f;
      const f3 = f2 * f;
      return {
        x: 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * f + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * f2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * f3),
        y: 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * f + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * f2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * f3),
      };
    };

    const STREAMS = Array.from({ length: 8 }, (_, i) => ({
      offset: (i / 8) + Math.random() * 0.05,
      speed: 0.11 + (i % 4) * 0.032,
      length: 0.11 + (i % 3) * 0.055,
      lateral: ((i % 5) - 2) * 0.011,
      isGold: i % 3 === 0,
      width: 1.5 + (i % 3) * 1.15,
    }));

    const DROPLETS = Array.from({ length: 8 }, () => ({
      t: Math.random(),
      speed: 0.04 + Math.random() * 0.09,
      spreadX: (Math.random() - 0.5) * 0.085,
      spreadY: (Math.random() - 0.5) * 0.075,
      r: 1.0 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2,
      isGold: Math.random() > 0.52,
    }));

    const resizeCanvases = () => {
      // Cap the canvas backing resolution tightly: under software rendering a
      // full-resolution (~1920px) canvas is the dominant cost and freezes the
      // main thread, starving the loader that drives the reveal hand-off. The
      // liquid layer is decorative, so a lower resolution is visually fine.
      const dpr = Math.min(window.devicePixelRatio || 1, 1);
      const maxW = 820;
      const maxH = 460;
      const w = Math.min(maxW, Math.max(320, Math.round(sceneInnerStage.clientWidth * dpr)));
      const h = Math.min(maxH, Math.max(180, Math.round(sceneInnerStage.clientHeight * dpr)));
      if (liquidCanvas.width !== w || liquidCanvas.height !== h) {
        liquidCanvas.width = w;
        liquidCanvas.height = h;
      }
      const pw = Math.min(420, Math.max(240, Math.round(window.innerWidth * dpr)));
      const ph = Math.min(640, Math.max(360, Math.round(window.innerHeight * dpr)));
      if (portraitCanvas.width !== pw || portraitCanvas.height !== ph) {
        portraitCanvas.width = pw;
        portraitCanvas.height = ph;
      }
    };

    const drawRibbonScene = (
      ctx2d: CanvasRenderingContext2D,
      ctrl: ReadonlyArray<readonly [number, number]>,
      W: number,
      H: number,
      scale: number,
      tSec: number,
      introElapsed: number,
      includeGlassBody: boolean,
    ) => {
      ctx2d.clearRect(0, 0, W, H);

      if (includeGlassBody) {
        ctx2d.save();
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        const steps = 64;
        for (let s = 0; s <= steps; s++) {
          const pt = sampleSpline(ctrl, s / steps);
          const sx = pt.x * W;
          const sy = pt.y * H;
          if (s === 0) ctx2d.moveTo(sx, sy);
          else ctx2d.lineTo(sx, sy);
        }
        const bodyGrad = ctx2d.createLinearGradient(0, 0, W, H * 0.8);
        bodyGrad.addColorStop(0, 'rgba(110, 185, 255, 0.14)');
        bodyGrad.addColorStop(0.5, 'rgba(255, 214, 140, 0.18)');
        bodyGrad.addColorStop(1, 'rgba(120, 200, 255, 0.16)');
        ctx2d.strokeStyle = bodyGrad;
        ctx2d.lineWidth = 24 * scale;
        ctx2d.stroke();
        ctx2d.restore();
      }

      if (introElapsed < 2.2) {
        const headT = Math.min(1.08, introElapsed / 1.45);
        const surgeAlpha = introElapsed < 1.5 ? 0.92 : Math.max(0, 1 - (introElapsed - 1.5) / 0.7);
        ctx2d.save();
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        const steps = 42;
        const tailT = Math.max(0, headT - 0.36);
        for (let s = 0; s <= steps; s++) {
          const u = tailT + (headT - tailT) * (s / steps);
          if (u > 1) break;
          const pt = sampleSpline(ctrl, u);
          const sx = pt.x * W;
          const sy = pt.y * H;
          if (s === 0) ctx2d.moveTo(sx, sy);
          else ctx2d.lineTo(sx, sy);
        }
        const headPt = sampleSpline(ctrl, Math.min(1, headT));
        const tailPt = sampleSpline(ctrl, tailT);
        const gSurge = ctx2d.createLinearGradient(tailPt.x * W, tailPt.y * H, headPt.x * W, headPt.y * H);
        gSurge.addColorStop(0, 'rgba(80, 175, 255, 0)');
        gSurge.addColorStop(0.55, `rgba(135, 215, 255, ${(0.55 * surgeAlpha).toFixed(3)})`);
        gSurge.addColorStop(0.85, `rgba(255, 224, 152, ${(0.85 * surgeAlpha).toFixed(3)})`);
        gSurge.addColorStop(1, `rgba(255, 252, 240, ${(0.98 * surgeAlpha).toFixed(3)})`);
        ctx2d.strokeStyle = gSurge;
        ctx2d.lineWidth = 14 * scale;
        ctx2d.stroke();

        const burst = ctx2d.createRadialGradient(headPt.x * W, headPt.y * H, 0, headPt.x * W, headPt.y * H, 65 * scale);
        burst.addColorStop(0, `rgba(255, 250, 232, ${(0.85 * surgeAlpha).toFixed(3)})`);
        burst.addColorStop(0.4, `rgba(145, 218, 255, ${(0.42 * surgeAlpha).toFixed(3)})`);
        burst.addColorStop(1, 'rgba(80, 165, 255, 0)');
        ctx2d.fillStyle = burst;
        ctx2d.beginPath();
        ctx2d.arc(headPt.x * W, headPt.y * H, 65 * scale, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
      }

      ctx2d.save();
      ctx2d.lineCap = 'round';
      for (const st of STREAMS) {
        const head = (st.offset + tSec * st.speed) % 1.18;
        const tail = head - st.length;
        const t0 = Math.max(0, tail);
        const t1 = Math.min(1, head);
        if (t1 <= t0 + 0.01) continue;

        const pStart = sampleSpline(ctrl, t0);
        const pEnd = sampleSpline(ctrl, t1);
        const grad = ctx2d.createLinearGradient(pStart.x * W, pStart.y * H, pEnd.x * W, pEnd.y * H);
        if (st.isGold) {
          grad.addColorStop(0, 'rgba(245, 192, 96, 0)');
          grad.addColorStop(0.5, 'rgba(255, 218, 138, 0.4)');
          grad.addColorStop(0.88, 'rgba(255, 244, 210, 0.72)');
          grad.addColorStop(1, 'rgba(255, 235, 180, 0)');
        } else {
          grad.addColorStop(0, 'rgba(96, 184, 255, 0)');
          grad.addColorStop(0.5, 'rgba(155, 222, 255, 0.36)');
          grad.addColorStop(0.88, 'rgba(232, 248, 255, 0.68)');
          grad.addColorStop(1, 'rgba(120, 200, 255, 0)');
        }

        ctx2d.beginPath();
        const segs = 8;
        for (let s = 0; s <= segs; s++) {
          const u = t0 + (t1 - t0) * (s / segs);
          const pt = sampleSpline(ctrl, u);
          const wave = Math.sin(u * 18 - tSec * 3.2) * 0.004;
          const sx = (pt.x + st.lateral + wave) * W;
          const sy = (pt.y + st.lateral * 0.8 - wave) * H;
          if (s === 0) ctx2d.moveTo(sx, sy);
          else ctx2d.lineTo(sx, sy);
        }
        ctx2d.strokeStyle = grad;
        ctx2d.lineWidth = st.width * scale;
        ctx2d.stroke();
      }
      ctx2d.restore();

      for (const d of DROPLETS) {
        d.t = (d.t + d.speed * 0.008) % 1;
        const pt = sampleSpline(ctrl, d.t);
        const drift = Math.sin(tSec * 2.1 + d.phase) * 0.008;
        const sx = (pt.x + d.spreadX + drift) * W;
        const sy = (pt.y + d.spreadY - Math.abs(drift) * 0.7) * H;
        const fadeEdge = Math.sin(d.t * Math.PI);
        const sparkle = 0.45 + 0.55 * Math.sin(tSec * 3.4 + d.phase);
        const alpha = fadeEdge * sparkle * 0.75;
        const rad = d.r * scale;

        const gDrop = ctx2d.createRadialGradient(sx, sy, 0, sx, sy, rad * 3.2);
        if (d.isGold) {
          gDrop.addColorStop(0, `rgba(255, 240, 195, ${alpha.toFixed(3)})`);
          gDrop.addColorStop(0.45, `rgba(255, 198, 98, ${(alpha * 0.45).toFixed(3)})`);
          gDrop.addColorStop(1, 'rgba(245, 170, 60, 0)');
        } else {
          gDrop.addColorStop(0, `rgba(235, 248, 255, ${alpha.toFixed(3)})`);
          gDrop.addColorStop(0.45, `rgba(128, 208, 255, ${(alpha * 0.45).toFixed(3)})`);
          gDrop.addColorStop(1, 'rgba(70, 155, 255, 0)');
        }
        ctx2d.fillStyle = gDrop;
        ctx2d.beginPath();
        ctx2d.arc(sx, sy, rad * 3.2, 0, Math.PI * 2);
        ctx2d.fill();
      }
    };

    // Render loop, throttled to ~10fps: under software rendering a dense
    // rAF schedule is expensive, so a low frame rate keeps the event loop
    // free for the hand-off timers.
    const renderLiquid = (now: number) => {
      if (this.finished || this.destroyRef.destroyed) return;
      if (this.lastRenderTime === 0 || now - this.lastRenderTime >= 100) {
        this.lastRenderTime = now;
        try {
          const tSec = now * 0.001;
          const introElapsed = (now - this.introWaveStart) / 1000;

          drawRibbonScene(lctx, RIBBON_CTRL, liquidCanvas.width, liquidCanvas.height, liquidCanvas.width / 1672, tSec, introElapsed, false);

          if (window.innerWidth / Math.max(1, window.innerHeight) <= 1.1) {
            drawRibbonScene(pctx, PORTRAIT_CTRL, portraitCanvas.width, portraitCanvas.height, portraitCanvas.width / 680, tSec, introElapsed, true);
          }
        } catch (err) {
          // A render failure should never trap the visitor; bail out safely.
          this.finish();
          return;
        }
      }
      this.liquidAnimId = requestAnimationFrame(renderLiquid);
    };

    const clearIntroTimers = () => {
      this.introTimers.forEach(t => clearTimeout(t));
      this.introTimers = [];
      if (this.loaderAnimId) {
        cancelAnimationFrame(this.loaderAnimId);
        this.loaderAnimId = 0;
      }
    };

    const playIntroSequence = () => {
      clearIntroTimers();
      this.introWaveStart = performance.now();
      this.lastRenderTime = 0;

      sceneInnerStage.classList.remove('stage-awake', 'float-active');
      loaderOverlay.classList.remove('done');
      loaderFill.style.width = '0%';
      loaderPercent.textContent = '0%';

      panels.forEach(p => {
        p.style.transition = 'none';
        p.classList.remove('entered');
      });
      logoStage.classList.remove('sheen-flash');
      logoFullLock.classList.remove('locked');
      logoPieces.forEach(p => {
        p.style.transition = 'none';
        p.classList.remove('assembled');
      });
      [titleGlobal, subtitleUae].forEach(el => {
        el.style.transition = 'none';
        el.classList.remove('revealed');
      });

      void sceneInnerStage.offsetWidth;

      panels.forEach(p => { p.style.transition = ''; });
      logoPieces.forEach(p => { p.style.transition = ''; });
      [titleGlobal, subtitleUae].forEach(el => { el.style.transition = ''; });

      this.introTimers.push(window.setTimeout(() => {
        sceneInnerStage.classList.add('stage-awake');
      }, 50));

      const startTime = performance.now();
      const duration = 3000;
      const tickLoader = (now: number) => {
        if (this.finished || this.destroyRef.destroyed) return;
        const raw = Math.min(1, (now - startTime) / duration);
        try {
          const eased = raw < 0.78
            ? (raw / 0.78) * 0.82
            : 0.82 + (1 - Math.pow(1 - (raw - 0.78) / 0.22, 2.2)) * 0.18;
          const pct = Math.min(100, Math.round(eased * 100));
          loaderFill.style.width = (eased * 100).toFixed(2) + '%';
          loaderPercent.textContent = pct + '%';
        } catch (err) {
          this.finish();
          return;
        }

        if (raw < 1) {
          this.loaderAnimId = requestAnimationFrame(tickLoader);
        } else {
          loaderFill.style.width = '100%';
          loaderPercent.textContent = '100%';
          this.loaderAnimId = 0;
          this.introTimers.push(window.setTimeout(() => {
            loaderOverlay.classList.add('done');
          }, 680));
        }
      };
      this.loaderAnimId = requestAnimationFrame(tickLoader);

      // Hand-off: a single fixed timer starts the circular reveal. The wipe
      // rAF loop drives the mask radius and calls finish() when it completes,
      // so no separate finish timer is needed (a second timer would fire in
      // the same burst under software rendering and kill the wipe early).
      this.introTimers.push(window.setTimeout(() => {
        if (this.finished || this.destroyRef.destroyed || this.revealingPage()) return;
        loaderFill.style.width = '100%';
        loaderPercent.textContent = '100%';
        this.loaderAnimId = 0;
        loaderOverlay.classList.add('done');
        this.startRevealWipe(loaderFill);
      }, 4600));

      const panelDelays = [420, 640, 820, 1020];
      panels.forEach((panel, i) => {
        this.introTimers.push(window.setTimeout(() => panel.classList.add('entered'), panelDelays[i]!));
      });

      const pieceDelays = [550, 740, 920, 1120, 1300, 1480];
      logoPieces.forEach((piece, i) => {
        this.introTimers.push(window.setTimeout(() => piece.classList.add('assembled'), pieceDelays[i]!));
      });

      this.introTimers.push(window.setTimeout(() => {
        logoFullLock.classList.add('locked');
        logoStage.classList.add('sheen-flash');
      }, 2180));

      this.introTimers.push(window.setTimeout(() => titleGlobal.classList.add('revealed'), 1800));
      this.introTimers.push(window.setTimeout(() => subtitleUae.classList.add('revealed'), 2120));

      this.introTimers.push(window.setTimeout(() => {
        sceneInnerStage.classList.add('float-active');
      }, 2350));
    };

    // Smooth 3D depth parallax on mouse movement
    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      sceneFrame.style.transform = `rotateY(${(nx * 2.4).toFixed(2)}deg) rotateX(${(-ny * 1.7).toFixed(2)}deg)`;
    };
    const onMouseLeave = () => {
      sceneFrame.style.transform = 'rotateX(0deg) rotateY(0deg)';
    };
    const onResize = () => resizeCanvases();
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'r') playIntroSequence();
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKey);
    this.cleanup.push(() => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKey);
    });

    resizeCanvases();
    if (this.liquidAnimId) cancelAnimationFrame(this.liquidAnimId);
    this.liquidAnimId = requestAnimationFrame(renderLiquid);
    playIntroSequence();
  }

  /**
   * Circular wipe reveal: when the loader reaches 100%, grow a golden
   * circle from the loader dot. The intro viewport is masked with a
   * radial-gradient whose transparent core expands to cover the screen
   * (CSS-animated via @property for GPU compositing), revealing the
   * homepage beneath; a gold ring draws the expanding boundary in the
   * dot's own color. The canvas render loop is paused and a lightweight rAF
   * loop drives the mask radius so the wipe is visible. `finish()` fires when
   * the wipe completes.
   */
  private startRevealWipe(loaderFill: HTMLElement): void {
    if (this.finished || this.destroyRef.destroyed || this.revealingPage()) return;
    // Reveal the homepage underneath first — the hand-off must always happen.
    this.revealingPage.set(true);
    this.revealing.emit();

    // Pause the canvas render loop so the main thread is free for the wipe.
    if (this.liquidAnimId) {
      cancelAnimationFrame(this.liquidAnimId);
      this.liquidAnimId = 0;
    }

    try {
      const viewport = this.host.nativeElement.querySelector<HTMLElement>('.viewport');
      const ring = this.revealRing().nativeElement;
      const fillRect = loaderFill.getBoundingClientRect();
      // The loader dot is loader-fill::after, anchored at the fill's right
      // edge and vertically centered on the fill.
      const dotX = fillRect.right + 6;
      const dotY = fillRect.top + fillRect.height / 2;

      ring.classList.add('active');
      ring.style.left = dotX + 'px';
      ring.style.top = dotY + 'px';

      if (viewport) {
        viewport.style.setProperty('--wipe-x', dotX + 'px');
        viewport.style.setProperty('--wipe-y', dotY + 'px');
        viewport.style.setProperty('--wipe-r', '0px');
        viewport.classList.add('wiping');
      }
    } catch {
      // Visual wipe is best-effort; the hand-off already fired above.
      this.finish();
      return;
    }

    // rAF loop drives the mask radius from 0 to 1500px over 850ms.
    const wipeStart = performance.now();
    const wipeDuration = 850;
    const maxR = 1500;
    const tickWipe = (now: number) => {
      if (this.finished || this.destroyRef.destroyed) return;
      const elapsed = now - wipeStart;
      const t = Math.min(1, elapsed / wipeDuration);
      // Ease-out for a natural reveal.
      const eased = 1 - Math.pow(1 - t, 3);
      const r = Math.round(eased * maxR);
      const viewport = this.host.nativeElement.querySelector<HTMLElement>('.viewport');
      if (viewport) {
        viewport.style.setProperty('--wipe-r', r + 'px');
      }
      if (t < 1) {
        this.revealAnimId = requestAnimationFrame(tickWipe);
      } else {
        this.revealAnimId = 0;
        this.finish();
      }
    };
    this.revealAnimId = requestAnimationFrame(tickWipe);
  }

  private dispose(): void {
    this.introTimers.forEach(t => clearTimeout(t));
    this.introTimers = [];
    if (this.liquidAnimId) cancelAnimationFrame(this.liquidAnimId);
    this.liquidAnimId = 0;
    if (this.loaderAnimId) cancelAnimationFrame(this.loaderAnimId);
    this.loaderAnimId = 0;
    if (this.revealAnimId) cancelAnimationFrame(this.revealAnimId);
    this.revealAnimId = 0;
    this.cleanup.splice(0).forEach(dispose => dispose());
  }
}
