import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera';
import { Engine } from '@babylonjs/core/Engines/engine';
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { CreateGround } from '@babylonjs/core/Meshes/Builders/groundBuilder';
import { CreateSphere } from '@babylonjs/core/Meshes/Builders/sphereBuilder';
import { Scene } from '@babylonjs/core/scene';
import { css, html, LitElement, type PropertyValues } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import type { ColorPreset } from './app-sidebar.ts';

const initialCameraPosition = new Vector3(0, 5, -10);

const colorLookup: Record<ColorPreset, Color3> = {
  red: Color3.Red(),
  green: Color3.Green(),
  blue: Color3.Blue(),
};

/**
 * Shows the 3D scene. Works like a built-in HTML element: attributes go in, events come out.
 *
 * @fires fps-change - Once per second, with the frame rate in `detail`
 */
@customElement('babylon-canvas')
export class BabylonCanvas extends LitElement {
  static styles = css`
    :host,
    canvas {
      display: block;
      width: 100%;
      height: 100%;
    }
  `;

  @property() color: ColorPreset = 'red';

  @query('canvas') private canvas!: HTMLCanvasElement;

  // BabylonJS draws these itself, so they are normal fields: a change does not render the element again
  private engine?: Engine;
  private camera?: FreeCamera;
  private sphereMaterial?: StandardMaterial;
  private fpsInterval?: number;

  private resizeObserver = new ResizeObserver(() => {
    this.engine?.resize(true);
    this.engine?.scenes[0]?.render();
  });

  connectedCallback() {
    super.connectedCallback();
    // The first time, the canvas does not exist yet and firstUpdated creates the scene.
    // This is for an element that was removed from the page and is added again.
    if (this.hasUpdated) this.createScene();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.fpsInterval);
    this.resizeObserver.disconnect();
    this.engine?.dispose();
    this.engine = undefined;
  }

  render() {
    return html`<canvas></canvas>`;
  }

  firstUpdated() {
    this.createScene();
  }

  updated(changedProperties: PropertyValues<this>) {
    if (changedProperties.has('color')) this.applyColor();
  }

  resetCamera() {
    if (!this.camera) return;
    this.camera.position = initialCameraPosition.clone();
    this.camera.setTarget(Vector3.Zero());
  }

  private applyColor() {
    if (this.sphereMaterial) {
      this.sphereMaterial.diffuseColor = colorLookup[this.color];
    }
  }

  private createScene() {
    const engine = new Engine(this.canvas, true);
    const scene = new Scene(engine);
    this.engine = engine;

    this.camera = new FreeCamera(
      'camera',
      initialCameraPosition.clone(),
      scene,
    );
    this.camera.setTarget(Vector3.Zero());
    this.camera.attachControl(this.canvas, true);

    const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene);
    light.intensity = 0.7;

    const sphere = CreateSphere('sphere', { diameter: 2, segments: 32 }, scene);
    sphere.position.y = 1;
    this.sphereMaterial = new StandardMaterial('sphereMaterial', scene);
    sphere.material = this.sphereMaterial;
    this.applyColor();

    CreateGround('ground', { width: 6, height: 6 }, scene);

    engine.runRenderLoop(() => scene.render());
    this.resizeObserver.observe(this.canvas);

    this.fpsInterval = window.setInterval(() => {
      const detail = Math.round(engine.getFps());
      this.dispatchEvent(new CustomEvent('fps-change', { detail }));
    }, 1000);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'babylon-canvas': BabylonCanvas;
  }
}
