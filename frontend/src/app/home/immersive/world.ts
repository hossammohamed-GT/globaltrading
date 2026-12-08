import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type WorldTheme = 'light' | 'dark';
export type Finish = 'silver' | 'champagne' | 'graphite';
export interface WorldState {
  progress: number;
  theme: WorldTheme;
  finish: Finish;
  exploded: boolean;
  brand: 'LUFLY' | 'DEANTE';
  reduced: boolean;
}

const stops = [
  { position: [12, 6.6, 17], target: [-2.8, 2.2, -2] },
  { position: [6.8, 4.5, 9], target: [-1.5, 2.0, -1] },
  { position: [4.8, 3.3, 5.7], target: [.1, 1.9, .1] },
  { position: [14, 4.6, 7.8], target: [8.2, 2.4, -3.4] },
  { position: [15, 9, 22], target: [-1, 1.5, -3] },
];
const smooth = (x: number) => { x = T.MathUtils.clamp(x, 0, 1); return x * x * (3 - 2 * x); };

/** Original procedural concept set. No manufacturer geometry or claims. */
export class ImmersiveWorld {
  private readonly scene = new T.Scene();
  private readonly camera = new T.PerspectiveCamera(37, 1, .1, 140);
  private readonly renderer: T.WebGLRenderer;
  private readonly environment: T.WebGLRenderTarget;
  private readonly materials: T.Material[] = [];
  private readonly textures: T.Texture[] = [];
  private readonly stone: T.MeshStandardMaterial;
  private readonly paleStone: T.MeshStandardMaterial;
  private readonly metal: T.MeshStandardMaterial;
  private readonly trim: T.MeshStandardMaterial;
  private readonly glow: T.MeshBasicMaterial;
  private readonly water: T.MeshPhysicalMaterial;
  private readonly fixture = new T.Group();
  private readonly spout = new T.Group();
  private readonly lever = new T.Group();
  private readonly collar = new T.Group();
  private readonly flyingRings = new T.Group();
  private readonly portals = new T.Group();
  private readonly key: T.DirectionalLight;
  private readonly fill: T.HemisphereLight;
  private readonly brandOrbs: T.Mesh[] = [];
  private readonly target = new T.Vector3();
  private readonly targetPosition = new T.Vector3();
  private disposed = false;
  private assemblyAmount = 0;
  private lastRender = 0;
  private renders = 0;
  private currentTheme = '';
  private currentFinish = '';
  private width = 1;
  private height = 1;

  constructor(private readonly canvas: HTMLCanvasElement, private readonly lowPower: boolean) {
    this.renderer = new T.WebGLRenderer({ canvas, antialias: !lowPower, alpha: false, powerPreference: 'low-power' });
    const gl = this.renderer.getContext();
    const debug = gl.getExtension('WEBGL_debug_renderer_info');
    const software = debug && /swiftshader|llvmpipe|software/i.test(String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)));
    this.lowPower = lowPower || !!software;
    lowPower = this.lowPower;
    this.renderer.setPixelRatio(software ? .75 : Math.min(devicePixelRatio || 1, lowPower ? 1 : 1.5));
    this.renderer.outputColorSpace = T.SRGBColorSpace;
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = !lowPower;
    this.renderer.shadowMap.type = T.PCFSoftShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;
    const generator = new T.PMREMGenerator(this.renderer);
    const room = new RoomEnvironment();
    this.environment = generator.fromScene(room, .06);
    this.scene.environment = this.environment.texture;
    room.dispose();
    generator.dispose();

    const texture = this.stoneTexture();
    this.stone = this.material(new T.MeshStandardMaterial({ color: '#ccc7bb', roughness: .88, map: texture }));
    this.paleStone = this.material(new T.MeshStandardMaterial({ color: '#ede9df', roughness: .73, map: texture }));
    this.metal = this.material(new T.MeshStandardMaterial({ color: '#c5d0de', metalness: 1, roughness: .2, envMapIntensity: 1.8 }));
    this.trim = this.material(new T.MeshStandardMaterial({ color: '#95aeb8', metalness: .85, roughness: .25 }));
    this.glow = this.material(new T.MeshBasicMaterial({ color: '#a6e8ed' }));
    this.water = this.material(new T.MeshPhysicalMaterial({ color: '#508293', metalness: .7, roughness: .17, clearcoat: 1, clearcoatRoughness: .16, envMapIntensity: 1.6 }));

    this.fill = new T.HemisphereLight('#eef8ff', '#727267', 2.8);
    this.scene.add(this.fill);
    this.key = new T.DirectionalLight('#fff2da', 5);
    this.key.position.set(-6, 15, 8);
    this.key.castShadow = !lowPower;
    this.key.shadow.mapSize.set(1024, 1024);
    Object.assign(this.key.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 60 });
    this.key.shadow.bias = -.0007;
    this.key.shadow.normalBias = .04;
    this.scene.add(this.key);
    const rim = new T.DirectionalLight('#9edff2', 3);
    rim.position.set(5, 7, -10);
    this.scene.add(rim);
    this.buildArchitecture();
    this.buildFixture();
    this.buildBrandGallery();
    this.scene.add(this.fixture, this.flyingRings, this.portals);
  }

  private material<M extends T.Material>(material: M): M { this.materials.push(material); return material; }

  private mesh(geometry: T.BufferGeometry, material: T.Material, parent: T.Object3D = this.scene): T.Mesh {
    const mesh = new T.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  private stoneTexture(): T.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const context = canvas.getContext('2d')!;
    const image = context.createImageData(256, 256);
    let seed = 49;
    for (let i = 0; i < image.data.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      const shade = 217 + (seed % 30);
      image.data[i] = shade;
      image.data[i + 1] = shade - 2;
      image.data[i + 2] = shade - 5;
      image.data[i + 3] = 255;
    }
    context.putImageData(image, 0, 0);
    context.strokeStyle = 'rgba(103,104,99,.07)';
    for (let y = 0; y < 256; y += 11) {
      context.beginPath(); context.moveTo(0, y); context.bezierCurveTo(80, y - 4, 180, y + 5, 256, y); context.stroke();
    }
    const texture = new T.CanvasTexture(canvas);
    texture.wrapS = texture.wrapT = T.RepeatWrapping;
    texture.repeat.set(2, 2);
    texture.colorSpace = T.SRGBColorSpace;
    this.textures.push(texture);
    return texture;
  }

  private arch(width: number, height: number, thickness: number): T.ExtrudeGeometry {
    const r = width / 2;
    const shape = new T.Shape();
    shape.moveTo(-r, 0); shape.lineTo(-r, height - r);
    shape.absarc(0, height - r, r, Math.PI, 0, true);
    const ri = r - thickness;
    shape.lineTo(r, 0); shape.lineTo(ri, 0); shape.lineTo(ri, height - r);
    shape.absarc(0, height - r, ri, 0, Math.PI, false);
    shape.lineTo(-ri, 0); shape.lineTo(-r, 0);
    return new T.ExtrudeGeometry(shape, { depth: .48, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .045, bevelThickness: .035, curveSegments: 48 });
  }

  private buildArchitecture(): void {
    const ground = this.mesh(new T.PlaneGeometry(160, 160), this.water);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -.41;
    ground.castShadow = false;
    const deck = this.mesh(new T.CylinderGeometry(5.5, 5.65, .35, 96), this.stone);
    deck.position.set(0, -.2, -1.7);
    const steps = [5.9, 6.3, 6.7];
    steps.forEach((radius, i) => {
      const step = this.mesh(new T.CylinderGeometry(radius, radius, .12, 96), this.paleStone);
      step.position.set(0, -.38 - i * .1, -1.7);
    });
    // Repeated sculptural portals, not a patterned background grid.
    [0, 1, 2, 3].forEach(i => {
      const arch = this.mesh(this.arch(6.8, 8.5, .55), this.paleStone, this.portals);
      arch.position.set(-1.5, -.08, -4.6 - i * 3.5);
      const threshold = this.mesh(new T.BoxGeometry(6.7, .12, 3.6), this.stone);
      threshold.position.set(-1.5, -.1, -5.7 - i * 3.5);
    });
    const disc = this.mesh(new T.CircleGeometry(2.15, 96), this.glow);
    disc.position.set(-1.5, 4.7, -16.8);
    const halo = this.mesh(new T.TorusGeometry(3.05, .045, 12, 128), this.trim);
    halo.position.set(1, 3.4, -3.2);
    halo.rotation.y = -.28;
    const inner = this.mesh(new T.TorusGeometry(2.91, .012, 8, 128), this.glow);
    inner.position.copy(halo.position); inner.rotation.copy(halo.rotation);
    const contact = this.contactTexture();
    const contactMaterial = this.material(new T.MeshBasicMaterial({ map: contact, transparent: true, opacity: .32, depthWrite: false, color: '#122e40' }));
    const contactPlane = this.mesh(new T.PlaneGeometry(4.5, 4.5), contactMaterial);
    contactPlane.rotation.x = -Math.PI / 2; contactPlane.position.set(.8, .001, .6); contactPlane.castShadow = false;
    for (let i = 0; i < 12; i++) {
      const column = this.mesh(new T.CylinderGeometry(.09, .09, 7.3, 12), this.paleStone);
      column.position.set(-5.9 - Math.sin(i * .18) * 1.4, 3.5, 1.8 - i * 1.05);
    }
    const bridge = this.mesh(new T.BoxGeometry(5.5, .18, 1.7), this.stone);
    bridge.position.set(6.8, -.1, -3.1);
    [-1, 1].forEach(side => {
      const ring = this.mesh(new T.TorusGeometry(1.95, .018, 8, 100), this.trim, this.flyingRings);
      ring.rotation.x = Math.PI / 2; ring.position.set(.8, .12, .6); ring.scale.setScalar(side === 1 ? 1.12 : 1.28);
    });
    for (let i = 0; i < 5; i++) {
      const block = this.mesh(new T.BoxGeometry(.45 + i * .1, .15, 1.25), this.paleStone);
      block.position.set(3.8, .1 + i * .17, -5.5 - i * .45);
    }
  }

  private contactTexture(): T.CanvasTexture {
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 128;
    const context = canvas.getContext('2d')!;
    const gradient = context.createRadialGradient(64, 64, 20, 64, 64, 64);
    gradient.addColorStop(0, 'rgba(0,0,0,.8)'); gradient.addColorStop(.6, 'rgba(0,0,0,.35)'); gradient.addColorStop(1, 'rgba(0,0,0,0)');
    context.fillStyle = gradient; context.fillRect(0, 0, 128, 128);
    const texture = new T.CanvasTexture(canvas); this.textures.push(texture); return texture;
  }

  private buildFixture(): void {
    this.fixture.position.set(.8, 0, .6);
    const pedestal = this.mesh(new T.CylinderGeometry(1.52, 1.62, 1.18, 96), this.stone, this.fixture);
    pedestal.position.y = .5;
    const top = this.mesh(new T.CylinderGeometry(1.54, 1.54, .12, 96), this.paleStone, this.fixture);
    top.position.y = 1.14;
    const bowlPoints = [
      new T.Vector2(.08, 0), new T.Vector2(.4, .01), new T.Vector2(.73, .09),
      new T.Vector2(.96, .28), new T.Vector2(1.04, .5), new T.Vector2(1.045, .58),
      new T.Vector2(1.0, .61), new T.Vector2(.95, .57), new T.Vector2(.88, .34),
      new T.Vector2(.68, .18), new T.Vector2(.35, .12), new T.Vector2(.08, .11),
    ];
    const bowl = this.mesh(new T.LatheGeometry(bowlPoints, 96), this.paleStone, this.fixture);
    bowl.position.set(-.08, 1.21, .22);
    this.spout.position.set(.33, 1.23, -.83);
    const body = this.mesh(new T.CylinderGeometry(.11, .12, .81, 40), this.metal, this.spout);
    body.position.y = .4;
    const path = new T.CatmullRomCurve3([
      new T.Vector3(0, .64, 0), new T.Vector3(0, .99, 0),
      new T.Vector3(0, 1.08, .16), new T.Vector3(0, 1.08, .4), new T.Vector3(0, 1.06, .61),
    ]);
    this.mesh(new T.TubeGeometry(path, 48, .095, 20, false), this.metal, this.spout);
    const nozzle = this.mesh(new T.CylinderGeometry(.077, .077, .04, 24), this.trim, this.spout);
    nozzle.position.set(0, 1.005, .61);
    const base = this.mesh(new T.CylinderGeometry(.16, .16, .045, 40), this.metal, this.collar);
    base.position.set(.33, 1.25, -.83);
    this.lever.position.set(.52, 2.0, -.83);
    const control = this.mesh(new T.CylinderGeometry(.085, .085, .2, 24), this.metal, this.lever);
    control.rotation.z = Math.PI / 2;
    const handle = this.mesh(new T.CylinderGeometry(.028, .028, .32, 16), this.metal, this.lever);
    handle.position.set(.075, .15, 0); handle.rotation.z = -.12;
    this.fixture.add(this.spout, this.lever, this.collar);
  }

  private buildBrandGallery(): void {
    const deck = this.mesh(new T.CylinderGeometry(4.6, 4.8, .35, 80), this.stone);
    deck.position.set(11, -.2, -4.8);
    [-1, 1].forEach((side, i) => {
      const x = 11 + side * 2;
      const arch = this.mesh(this.arch(3.1, 5.3, .22), this.trim);
      arch.position.set(x, 0, -5);
      const slab = this.mesh(new T.CylinderGeometry(1.25, 1.35, .25, 64), this.paleStone);
      slab.position.set(x, .05, -4.9);
      const orbMaterial = this.material(new T.MeshPhysicalMaterial({ color: i === 0 ? '#a4d1de' : '#c5c0a5', metalness: .75, roughness: .14, clearcoat: 1 }));
      const orb = this.mesh(i === 0 ? new T.TorusKnotGeometry(.65, .17, 100, 16, 2, 3) : new T.TorusGeometry(.88, .17, 20, 80), orbMaterial);
      orb.position.set(x, 2.25, -4.8);
      this.brandOrbs.push(orb);
      const light = this.mesh(new T.TorusGeometry(1.1, .012, 8, 80), this.glow);
      light.rotation.x = -Math.PI / 2; light.position.set(x, .19, -4.8);
    });
  }

  resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    this.width = Math.max(1, rect.width); this.height = Math.max(1, rect.height);
    this.renderer.setSize(this.width, this.height, false);
    this.camera.aspect = this.width / this.height;
    this.camera.fov = this.width < 700 ? 48 : 37;
    this.camera.updateProjectionMatrix();
  }

  render(state: WorldState): void {
    if (this.disposed) return;
    this.applyTheme(state.theme);
    this.applyFinish(state.finish);
    let p = T.MathUtils.clamp(state.progress, 0, 4);
    if (state.reduced) p = Math.round(p);
    const index = Math.min(3, Math.floor(p));
    const alpha = smooth(p - index);
    const from = stops[index], to = stops[index + 1];
    this.targetPosition.fromArray(from.position).lerp(new T.Vector3(...to.position as [number, number, number]), alpha);
    this.target.fromArray(from.target).lerp(new T.Vector3(...to.target as [number, number, number]), alpha);
    if (this.width < 700) {
      this.targetPosition.y += 1.8;
      this.targetPosition.z += p > 1.5 && p < 2.5 ? 1.8 : 3;
      this.target.y -= .2;
    }
    this.camera.position.copy(this.targetPosition);
    this.camera.lookAt(this.target);
    const detail = smooth(1 - Math.abs(p - 2));
    const now = performance.now();
    const elapsed = this.lastRender ? Math.min(120, now - this.lastRender) : 100;
    this.lastRender = now;
    const goal = state.exploded ? detail : 0;
    this.assemblyAmount = state.reduced ? goal : T.MathUtils.lerp(this.assemblyAmount, goal, 1 - Math.exp(-elapsed / 65));
    const explode = this.assemblyAmount;
    this.portals.children.forEach((portal, i) => {
      portal.position.y = -.08 + Math.sin(i * .7) * Math.sin(Math.min(p, 1) * Math.PI) * .6;
      portal.rotation.y = Math.sin(Math.min(p, 1) * Math.PI) * (i - 1.5) * .05;
    });
    if (Math.abs(this.spout.position.y - (1.23 + explode * .55)) > .001) this.renderer.shadowMap.needsUpdate = true;
    this.spout.position.y = 1.23 + explode * .55;
    this.lever.position.x = .52 + explode * .55;
    this.lever.position.y = 2 + explode * .55;
    this.collar.position.y = explode * .18;
    this.flyingRings.position.y = detail * .12;
    this.flyingRings.rotation.y = p * .2;
    this.brandOrbs.forEach((orb, i) => {
      orb.rotation.y = p * .3 + (state.brand === 'DEANTE' ? .65 : 0);
      orb.rotation.z = (i ? .4 : -.15) + p * .09;
      orb.scale.setScalar((state.brand === 'LUFLY') === (i === 0) ? 1.08 : .82);
    });
    this.renderer.render(this.scene, this.camera);
    this.canvas.dataset['renderCount'] = String(++this.renders);
    this.canvas.dataset['worldProgress'] = p.toFixed(3);
    this.canvas.dataset['quality'] = this.lowPower ? 'economy' : 'standard';
  }

  private applyTheme(theme: WorldTheme): void {
    if (this.currentTheme === theme) return;
    this.currentTheme = theme;
    const dark = theme === 'dark';
    const background = new T.Color(dark ? '#081b27' : '#eef2f6');
    this.scene.background = background;
    this.scene.fog = new T.FogExp2(background, dark ? .023 : .018);
    this.stone.color.set(dark ? '#254b60' : '#a7b6bc');
    this.paleStone.color.set(dark ? '#688b9f' : '#c8cecc');
    this.water.color.set(dark ? '#12394b' : '#a6c2cc');
    this.glow.color.set(dark ? '#9ae3dd' : '#e0f8ff');
    this.fill.intensity = dark ? .9 : 1.4;
    this.key.intensity = dark ? 3 : 3.5;
    this.renderer.shadowMap.needsUpdate = true;
    this.key.color.set(dark ? '#b2e4ff' : '#fff2da');
    this.renderer.toneMappingExposure = dark ? .95 : 1.05;
  }

  private applyFinish(finish: Finish): void {
    if (this.currentFinish === finish) return;
    this.currentFinish = finish;
    this.metal.color.set(finish === 'champagne' ? '#bba579' : finish === 'graphite' ? '#3d4e56' : '#d2e1e8');
    this.metal.roughness = finish === 'graphite' ? .36 : .2;
  }

  dispose(): void {
    this.disposed = true;
    const geometries = new Set<T.BufferGeometry>();
    this.scene.traverse(object => { if (object instanceof T.Mesh) geometries.add(object.geometry); });
    geometries.forEach(geometry => geometry.dispose());
    this.materials.forEach(material => material.dispose());
    this.textures.forEach(texture => texture.dispose());
    this.environment.dispose();
    this.scene.clear();
    this.renderer.dispose();
  }
}
