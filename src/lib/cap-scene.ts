/**
 * The live 3D model of the cap on its dummy inhaler.
 *
 * Geometry: public/models/aerythm-cap-b4.glb, converted from the team's Rev B4 STL (1 unit = 1 mm).
 * STL files hold no colour, so the colours below are the website's choice.
 * The scene only draws a frame when something has changed.
 */
import {
  ACESFilmicToneMapping,
  CanvasTexture,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShadowMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

import { STROKE_MM } from "@/lib/cap-model";

export type PartName =
  | "actuator"
  | "cover"
  | "canister"
  | "body"
  | "lid"
  | "tray"
  | "controller"
  | "battery"
  | "sensor"
  | "post"
  | "magnet"
  | "tape"
  | "screws";

export type Pose = {
  /** Camera angle around and above the model, in degrees. */
  azimuth: number;
  elevation: number;
  /** Millimetres of the model that must stay visible, down and across. */
  tall: number;
  wide: number;
  target: [number, number, number];
  /** Where the target sits on screen, as a share of the viewport from its centre. */
  shiftX: number;
  shiftY: number;
  /** 0 = assembled, 1 = taken apart. */
  explode: number;
  /** 0 = solid cap, 1 = see-through cap. */
  ghost: number;
};

type Finish = { color: string; roughness: number; metalness?: number; clearcoat?: number };

const FINISH: Record<PartName, Finish> = {
  actuator: { color: "#f4640f", roughness: 0.42, clearcoat: 0.25 },
  cover: { color: "#ffbd8c", roughness: 0.48, clearcoat: 0.15 },
  canister: { color: "#d9dbe2", roughness: 0.28, metalness: 0.92 },
  body: { color: "#6431cf", roughness: 0.46, clearcoat: 0.2 },
  lid: { color: "#c3aefc", roughness: 0.42, clearcoat: 0.25 },
  tray: { color: "#b9a2f5", roughness: 0.6 },
  controller: { color: "#1b1826", roughness: 0.5 },
  battery: { color: "#4d5670", roughness: 0.35, metalness: 0.45 },
  sensor: { color: "#c62f36", roughness: 0.5 },
  post: { color: "#4b22a6", roughness: 0.5, clearcoat: 0.15 },
  magnet: { color: "#e8eaf0", roughness: 0.18, metalness: 1 },
  tape: { color: "#2a2338", roughness: 0.9 },
  screws: { color: "#2a2338", roughness: 0.35, metalness: 0.7 },
};

/** How far each part travels when the cap is taken apart, in mm. */
const APART: Partial<Record<PartName, [number, number, number]>> = {
  body: [0, 9, 0],
  battery: [0, 31, 0],
  sensor: [0, 31, 0],
  tray: [0, 41, 0],
  controller: [0, 53, 0],
  lid: [0, 72, 0],
  screws: [0, 88, 0],
  post: [15, 0, 0],
  tape: [8, 0, 0],
  magnet: [15, 9, 0],
};

const PRESSED: readonly PartName[] = [
  "canister",
  "body",
  "lid",
  "tray",
  "controller",
  "battery",
  "sensor",
  "screws",
];
const SHELL: readonly PartName[] = ["body", "lid"];
const FADED = new Color("#e3daf8");
const FLOOR_Y = -75.2;
const FLOOR_SHADOW = 0.2;

const ease = (t: number) => t * t * (3 - 2 * t);

export function mixPose(a: Pose, b: Pose, t: number): Pose {
  const k = ease(MathUtils.clamp(t, 0, 1));
  const m = (x: number, y: number) => MathUtils.lerp(x, y, k);
  return {
    azimuth: m(a.azimuth, b.azimuth),
    elevation: m(a.elevation, b.elevation),
    tall: m(a.tall, b.tall),
    wide: m(a.wide, b.wide),
    target: [m(a.target[0], b.target[0]), m(a.target[1], b.target[1]), m(a.target[2], b.target[2])],
    shiftX: m(a.shiftX, b.shiftX),
    shiftY: m(a.shiftY, b.shiftY),
    explode: m(a.explode, b.explode),
    ghost: m(a.ghost, b.ghost),
  };
}

function softShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const g = canvas.getContext("2d")!;
  const fill = g.createRadialGradient(128, 128, 8, 128, 128, 128);
  fill.addColorStop(0, "rgba(40,10,30,0.42)");
  fill.addColorStop(0.45, "rgba(40,10,30,0.13)");
  fill.addColorStop(1, "rgba(40,10,30,0)");
  g.fillStyle = fill;
  g.fillRect(0, 0, 256, 256);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export class CapScene {
  /** 0 = at rest, 1 = pressed all the way. */
  travel = 0;
  /** 0 = resting on the inhaler, 1 = lifted clear. Used once, when the page opens. */
  lift = 0;
  highlight: readonly PartName[] | null = null;
  spin = 0;

  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(24, 1, 10, 2000);
  private model = new Group();
  private parts = new Map<PartName, Mesh>();
  private materials = new Map<PartName, MeshPhysicalMaterial>();
  private rest = new Map<PartName, Vector3>();
  private fade = new Map<PartName, number>();
  private width = 1;
  private height = 1;
  private ghost = -1;
  private floorShadow = new ShadowMaterial({ opacity: FLOOR_SHADOW });

  private constructor(canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;

    const pmrem = new PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.62;
    pmrem.dispose();

    this.scene.add(new HemisphereLight("#fff6ee", "#d9b7a0", 0.7));
    this.scene.add(this.camera, this.model);

    // The key light travels with the camera, so the model is lit the same way from every side.
    const key = new DirectionalLight("#ffffff", 2.4);
    key.position.set(-120, 170, 60);
    key.target.position.set(0, 0, -400);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.radius = 5;
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.25;
    Object.assign(key.shadow.camera, {
      left: -130,
      right: 130,
      top: 130,
      bottom: -130,
      near: 1,
      far: 1200,
    });
    this.camera.add(key, key.target);
    this.key = key;

    const floor = new Mesh(new PlaneGeometry(900, 900), this.floorShadow);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = FLOOR_Y;
    floor.receiveShadow = true;

    const contact = new Mesh(
      new PlaneGeometry(92, 104),
      new MeshBasicMaterial({ map: softShadowTexture(), transparent: true, depthWrite: false }),
    );
    contact.rotation.x = -Math.PI / 2;
    contact.position.set(0, FLOOR_Y + 0.1, -7);
    this.model.add(floor, contact);
  }

  private key: DirectionalLight;

  static async load(canvas: HTMLCanvasElement, url: string) {
    const stage = new CapScene(canvas);
    const gltf = await new GLTFLoader().loadAsync(url);
    gltf.scene.updateMatrixWorld(true);

    for (const name of Object.keys(FINISH) as PartName[]) {
      const node = gltf.scene.getObjectByName(name);
      if (!(node instanceof Mesh)) throw new Error(`The cap model has no part called "${name}"`);
      const { color, roughness, metalness = 0, clearcoat = 0 } = FINISH[name];
      const material = new MeshPhysicalMaterial({
        color,
        roughness,
        metalness,
        clearcoat,
        clearcoatRoughness: 0.5,
      });
      node.material = material;
      node.castShadow = true;
      node.receiveShadow = true;
      stage.parts.set(name, node);
      stage.materials.set(name, material);
      stage.rest.set(name, node.position.clone());
      stage.fade.set(name, 0);
    }
    for (const part of stage.parts.values()) stage.model.add(part);
    return stage;
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 700 ? 2 : 1.75));
    this.renderer.setSize(width, height, false);
  }

  /** Draws one frame. Returns true while a highlight is still fading, so the caller draws again. */
  render(pose: Pose) {
    const { camera, width, height } = this;
    const aspect = width / height;
    const half = Math.tan(MathUtils.degToRad(camera.fov / 2));
    const distance = Math.max(pose.tall / (2 * half), pose.wide / (2 * half * aspect));
    const az = MathUtils.degToRad(pose.azimuth + this.spin);
    const el = MathUtils.degToRad(pose.elevation);
    const target = new Vector3(...pose.target);

    camera.aspect = aspect;
    camera.position
      .set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el))
      .multiplyScalar(distance)
      .add(target);
    camera.lookAt(target);
    this.key.target.position.set(0, 0, -distance);
    this.key.position.set(-distance * 0.35, distance * 0.42, -distance * 0.45);
    camera.setViewOffset(width, height, -pose.shiftX * width, -pose.shiftY * height, width, height);

    for (const [name, part] of this.parts) {
      const [dx, dy, dz] = APART[name] ?? [0, 0, 0];
      const pressed = PRESSED.includes(name);
      const down = pressed ? this.travel * STROKE_MM * (1 - pose.explode) : 0;
      const lifted = pressed && name !== "canister" ? this.lift * 46 : 0;
      part.position
        .copy(this.rest.get(name)!)
        .add(new Vector3(dx * pose.explode, dy * pose.explode - down + lifted, dz * pose.explode));
    }

    this.setGhost(pose.ghost);
    const fading = this.stepHighlight();
    this.renderer.render(this.scene, camera);
    return fading;
  }

  /** Where a point on a part lands on the canvas, in CSS pixels. */
  project(name: PartName, offset: [number, number, number] = [0, 0, 0]) {
    const part = this.parts.get(name)!;
    part.updateWorldMatrix(true, false);
    part.geometry.computeBoundingBox();
    const point = part.geometry
      .boundingBox!.getCenter(new Vector3())
      .applyMatrix4(part.matrixWorld);
    point.add(new Vector3(...offset)).project(this.camera);
    return { x: ((point.x + 1) / 2) * this.width, y: ((1 - point.y) / 2) * this.height };
  }

  dispose() {
    for (const part of this.parts.values()) part.geometry.dispose();
    for (const material of this.materials.values()) material.dispose();
    this.renderer.dispose();
  }

  private setGhost(ghost: number) {
    if (Math.abs(ghost - this.ghost) < 0.001) return;
    this.ghost = ghost;
    // The close-up has text beside the model, so it goes without a long shadow.
    this.floorShadow.opacity = FLOOR_SHADOW * (1 - ghost);
    for (const name of SHELL) {
      const material = this.materials.get(name)!;
      const clear = ghost > 0.01;
      if (material.transparent !== clear) {
        material.transparent = clear;
        material.needsUpdate = true;
      }
      material.opacity = 1 - 0.72 * ghost;
      material.depthWrite = !clear;
      this.parts.get(name)!.castShadow = !clear;
    }
  }

  private stepHighlight() {
    let moving = false;
    for (const [name, material] of this.materials) {
      const goal = !this.highlight || this.highlight.includes(name) ? 0 : 0.8;
      const now = this.fade.get(name)!;
      const next = Math.abs(goal - now) < 0.01 ? goal : now + (goal - now) * 0.16;
      if (next !== goal) moving = true;
      this.fade.set(name, next);
      material.color.set(FINISH[name].color).lerp(FADED, next);
      material.metalness = (FINISH[name].metalness ?? 0) * (1 - next);
    }
    return moving;
  }
}
