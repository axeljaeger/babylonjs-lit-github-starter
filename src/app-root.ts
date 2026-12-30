import './components/app-sidebar.ts';
import './components/babylon-canvas.ts';
import { css, html, LitElement } from 'lit';
import { customElement, query, state } from 'lit/decorators.js';
import type { ColorPreset } from './components/app-sidebar.ts';
import type { BabylonCanvas } from './components/babylon-canvas.ts';

/** Holds the shared state and connects the 3D scene with the control panel. */
@customElement('app-root')
export class AppRoot extends LitElement {
  static styles = css`
    :host {
      display: block;
      height: 100%;
    }
  `;

  @state() private color: ColorPreset = 'red';
  @state() private fps = 0;

  @query('babylon-canvas') private babylon!: BabylonCanvas;

  render() {
    return html`
      <babylon-canvas
        color=${this.color}
        @fps-change=${this.onFpsChange}
      ></babylon-canvas>
      <app-sidebar
        color=${this.color}
        fps=${this.fps}
        @color-change=${this.onColorChange}
        @reset-camera=${() => this.babylon.resetCamera()}
      ></app-sidebar>
    `;
  }

  private onFpsChange(event: CustomEvent<number>) {
    this.fps = event.detail;
  }

  private onColorChange(event: CustomEvent<ColorPreset>) {
    this.color = event.detail;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'app-root': AppRoot;
  }
}
