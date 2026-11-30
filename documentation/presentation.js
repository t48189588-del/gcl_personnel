/**
 * GCL Operational Workflows — Reusable Bilingual Presentation Controller
 * Handles 45-second autoplay divided equally across scenes, pause/resume timing,
 * manual navigation timer reset, keyboard shortcuts, and Fullscreen API.
 */
(function () {
  'use strict';

  const TOTAL_AUTOPLAY_MS = 45000;
  const TICK_INTERVAL_MS = 100;

  class WorkflowPresentation {
    constructor(options = {}) {
      this.shell = document.getElementById(options.shellId || 'presentationShell');
      this.scenes = Array.from(document.querySelectorAll('.scene'));
      this.totalScenes = this.scenes.length;

      if (this.totalScenes === 0) return;

      this.totalDurationMs = options.totalDurationMs || TOTAL_AUTOPLAY_MS;
      this.slideDurationMs = this.totalDurationMs / this.totalScenes;

      // Elements
      this.progressBar = document.getElementById('progressBar');
      this.slideTimerBar = document.getElementById('slideTimerBar');
      this.counterTop = document.getElementById('counterTop');
      this.counterBottom = document.getElementById('counterBottom');
      this.countdownDisplay = document.getElementById('countdownDisplay');
      this.countdownPill = document.getElementById('countdownPill');
      this.playBtn = document.getElementById('playBtn');
      this.prevBtn = document.getElementById('prevBtn');
      this.nextBtn = document.getElementById('nextBtn');
      this.restartBtn = document.getElementById('restartBtn');
      this.fullscreenBtn = document.getElementById('fullscreenBtn');
      this.dotsContainer = document.getElementById('sceneDots');

      // Playback State
      this.currentIndex = 0;
      this.state = 'idle'; // 'idle' | 'playing' | 'paused' | 'completed'
      this.remainingSlideMs = this.slideDurationMs;
      this.lastTickTime = null;
      this.rafOrTimer = null;

      this.prefersReducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.buildSceneDots();
      this.bindEvents();
      this.renderScene(0);
      this.updateCountdownUI();
      this.updatePlayButtonUI();

      // Start 45-second autoplay cleanly on load unless user prefers reduced motion
      // (If reduced motion is preferred, user can still press Play or Space anytime.)
      if (!this.prefersReducedMotion) {
        this.play();
      }
    }

    buildSceneDots() {
      if (!this.dotsContainer) return;
      this.dotsContainer.innerHTML = '';
      this.dotButtons = this.scenes.map((scene, index) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'scene-dot';
        const label = scene.getAttribute('data-dot-label') || `${index + 1}`;
        btn.textContent = `${index + 1}. ${label}`;
        btn.setAttribute('aria-label', `Scene ${index + 1}`);
        btn.addEventListener('click', () => {
          this.goTo(index, { fromUser: true });
        });
        this.dotsContainer.appendChild(btn);
        return btn;
      });
    }

    bindEvents() {
      if (this.playBtn) {
        this.playBtn.addEventListener('click', () => this.togglePlay());
      }
      if (this.prevBtn) {
        this.prevBtn.addEventListener('click', () => this.prev());
      }
      if (this.nextBtn) {
        this.nextBtn.addEventListener('click', () => this.next());
      }
      if (this.restartBtn) {
        this.restartBtn.addEventListener('click', () => this.restart());
      }
      if (this.fullscreenBtn) {
        this.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
      }

      document.addEventListener('fullscreenchange', () => this.updateFullscreenUI());
      document.addEventListener('keydown', (e) => this.handleKeyDown(e));
    }

    handleKeyDown(event) {
      // Ignore shortcuts if user is typing in an input/textarea
      const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      switch (event.key) {
        case 'ArrowRight':
          event.preventDefault();
          this.next();
          break;
        case 'ArrowLeft':
          event.preventDefault();
          this.prev();
          break;
        case ' ':
          event.preventDefault();
          this.togglePlay();
          break;
        case 'Home':
          event.preventDefault();
          this.restart();
          break;
        case 'f':
        case 'F':
          event.preventDefault();
          this.toggleFullscreen();
          break;
        case 'Escape':
          // Browser handles exiting fullscreen naturally
          break;
        default:
          break;
      }
    }

    renderScene(index) {
      this.currentIndex = Math.max(0, Math.min(index, this.totalScenes - 1));

      this.scenes.forEach((scene, i) => {
        const isActive = i === this.currentIndex;
        scene.classList.toggle('active', isActive);
        scene.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      });

      if (this.dotButtons) {
        this.dotButtons.forEach((btn, i) => {
          btn.classList.toggle('active', i === this.currentIndex);
          btn.setAttribute('aria-current', i === this.currentIndex ? 'step' : 'false');
        });
      }

      if (this.progressBar) {
        const pct = ((this.currentIndex + 1) / this.totalScenes) * 100;
        this.progressBar.style.width = `${pct}%`;
      }

      const sceneNum = this.currentIndex + 1;
      if (this.counterTop) {
        this.counterTop.textContent = `Scene ${sceneNum} / ${this.totalScenes} | シーン ${sceneNum} / ${this.totalScenes}`;
      }
      if (this.counterBottom) {
        this.counterBottom.textContent = `Scene ${sceneNum} of ${this.totalScenes} / 全${this.totalScenes}シーン`;
      }

      if (this.prevBtn) {
        this.prevBtn.disabled = this.currentIndex === 0;
      }
      if (this.nextBtn) {
        this.nextBtn.disabled = this.currentIndex === this.totalScenes - 1;
      }
    }

    resetSlideTimer() {
      this.remainingSlideMs = this.slideDurationMs;
      this.lastTickTime = performance.now();
      this.updateCountdownUI();
    }

    goTo(index, { fromUser = false } = {}) {
      const clamped = Math.max(0, Math.min(index, this.totalScenes - 1));
      this.renderScene(clamped);

      if (fromUser) {
        // Manual navigation resets the current slide timer
        if (this.state === 'completed') {
          this.state = 'paused';
        }
        this.resetSlideTimer();
        this.updatePlayButtonUI();
      }
    }

    next() {
      if (this.currentIndex < this.totalScenes - 1) {
        this.goTo(this.currentIndex + 1, { fromUser: true });
      } else {
        // Stop cleanly at final slide
        this.completeAutoplay();
      }
    }

    prev() {
      if (this.currentIndex > 0) {
        this.goTo(this.currentIndex - 1, { fromUser: true });
      } else {
        this.resetSlideTimer();
      }
    }

    restart() {
      this.stopTimerLoop();
      this.state = 'idle';
      this.renderScene(0);
      this.resetSlideTimer();
      this.updatePlayButtonUI();
      this.updateCountdownUI();
    }

    togglePlay() {
      if (this.state === 'playing') {
        this.pause();
      } else {
        this.play();
      }
    }

    play() {
      if (this.state === 'playing') return;

      // If already completed on the final slide, do not unexpectedly restart from slide 1;
      // allow user to replay current final slide or use Restart for slide 1.
      if (this.state === 'completed' && this.currentIndex === this.totalScenes - 1) {
        this.remainingSlideMs = this.slideDurationMs;
      }

      if (this.remainingSlideMs <= 0) {
        this.remainingSlideMs = this.slideDurationMs;
      }

      this.state = 'playing';
      this.lastTickTime = performance.now();
      this.startTimerLoop();
      this.updatePlayButtonUI();
      this.updateCountdownUI();
    }

    pause() {
      if (this.state !== 'playing') return;
      this.syncElapsed();
      this.stopTimerLoop();
      this.state = 'paused';
      this.updatePlayButtonUI();
      this.updateCountdownUI();
    }

    completeAutoplay() {
      this.stopTimerLoop();
      this.remainingSlideMs = 0;
      this.state = 'completed';
      this.updatePlayButtonUI();
      this.updateCountdownUI();
    }

    startTimerLoop() {
      this.stopTimerLoop();
      this.rafOrTimer = window.setInterval(() => this.tick(), TICK_INTERVAL_MS);
    }

    stopTimerLoop() {
      if (this.rafOrTimer !== null) {
        clearInterval(this.rafOrTimer);
        this.rafOrTimer = null;
      }
    }

    syncElapsed() {
      if (this.lastTickTime === null) return;
      const now = performance.now();
      const delta = now - this.lastTickTime;
      this.lastTickTime = now;
      this.remainingSlideMs = Math.max(0, this.remainingSlideMs - delta);
    }

    tick() {
      if (this.state !== 'playing') return;

      this.syncElapsed();

      if (this.remainingSlideMs <= 0) {
        if (this.currentIndex < this.totalScenes - 1) {
          this.renderScene(this.currentIndex + 1);
          this.remainingSlideMs = this.slideDurationMs;
          this.lastTickTime = performance.now();
        } else {
          // Reached end of final slide: stop cleanly without restarting
          this.completeAutoplay();
          return;
        }
      }

      this.updateCountdownUI();
    }

    getTotalRemainingMs() {
      const remainingSlidesAfterCurrent = Math.max(0, this.totalScenes - 1 - this.currentIndex);
      return Math.max(0, this.remainingSlideMs + remainingSlidesAfterCurrent * this.slideDurationMs);
    }

    updateCountdownUI() {
      if (this.slideTimerBar) {
        const slidePct = Math.max(0, Math.min(100, (this.remainingSlideMs / this.slideDurationMs) * 100));
        this.slideTimerBar.style.width = `${slidePct}%`;
      }

      if (!this.countdownDisplay) return;

      const slideSec = (this.remainingSlideMs / 1000).toFixed(1);
      const totalSec = (this.getTotalRemainingMs() / 1000).toFixed(1);

      if (this.countdownPill) {
        this.countdownPill.classList.remove('is-playing', 'is-paused', 'is-completed');
        if (this.state === 'playing') this.countdownPill.classList.add('is-playing');
        if (this.state === 'paused') this.countdownPill.classList.add('is-paused');
        if (this.state === 'completed') this.countdownPill.classList.add('is-completed');
      }

      if (this.state === 'completed') {
        this.countdownDisplay.textContent =
          'Completed (0.0s) / 再生完了 (0.0秒)';
      } else if (this.state === 'paused') {
        this.countdownDisplay.textContent =
          `Paused — Slide: ${slideSec}s | Total: ${totalSec}s / 一時停止中 — 残り ${slideSec}秒 (計 ${totalSec}秒)`;
      } else if (this.state === 'playing') {
        this.countdownDisplay.textContent =
          `Autoplay — Slide: ${slideSec}s | Total: ${totalSec}s / 自動再生 — 残り ${slideSec}秒 (計 ${totalSec}秒)`;
      } else {
        this.countdownDisplay.textContent =
          `Ready — Slide: ${slideSec}s | Total: ${totalSec}s / 待機中 — 残り ${slideSec}秒 (計 ${totalSec}秒)`;
      }
    }

    updatePlayButtonUI() {
      if (!this.playBtn) return;

      const enSpan = this.playBtn.querySelector('.btn-en');
      const jpSpan = this.playBtn.querySelector('.btn-jp');

      this.playBtn.classList.toggle('is-playing', this.state === 'playing');

      if (this.state === 'playing') {
        if (enSpan) enSpan.textContent = '⏸ Pause';
        if (jpSpan) jpSpan.textContent = '一時停止';
      } else if (this.state === 'paused') {
        if (enSpan) enSpan.textContent = '▶ Resume';
        if (jpSpan) jpSpan.textContent = '再開';
      } else {
        if (enSpan) enSpan.textContent = '▶ Play';
        if (jpSpan) jpSpan.textContent = '再生';
      }
    }

    toggleFullscreen() {
      const target = document.documentElement;
      if (!document.fullscreenElement) {
        if (target.requestFullscreen) {
          target.requestFullscreen().catch(() => {});
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      }
    }

    updateFullscreenUI() {
      if (!this.fullscreenBtn) return;
      const isFs = Boolean(document.fullscreenElement);
      const enSpan = this.fullscreenBtn.querySelector('.btn-en');
      const jpSpan = this.fullscreenBtn.querySelector('.btn-jp');

      if (isFs) {
        if (enSpan) enSpan.textContent = '✕ Exit Fullscreen';
        if (jpSpan) jpSpan.textContent = '全画面終了';
      } else {
        if (enSpan) enSpan.textContent = '⛶ Fullscreen';
        if (jpSpan) jpSpan.textContent = '全画面';
      }
    }
  }

  window.WorkflowPresentation = WorkflowPresentation;

  document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.scene')) {
      window.gclPresentation = new WorkflowPresentation();
    }
  });
})();
