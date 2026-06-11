declare module "three" {
  export type Material = unknown;

  class Transform {
    x: number;
    y: number;
    z: number;
    set(x: number, y: number, z: number): void;
    setScalar(value: number): void;
  }

  export class Object3D {
    position: Transform;
    rotation: Transform;
    scale: Transform;
    add(...objects: Object3D[]): void;
  }

  export class Group extends Object3D {}

  export class Mesh extends Object3D {
    constructor(geometry?: unknown, material?: unknown);
  }

  export class Scene extends Object3D {
    fog: unknown;
  }

  export class PerspectiveCamera extends Object3D {
    aspect: number;
    constructor(fov: number, aspect: number, near: number, far: number);
    updateProjectionMatrix(): void;
  }

  export class WebGLRenderer {
    domElement: HTMLCanvasElement;
    outputEncoding: unknown;
    toneMapping: unknown;
    toneMappingExposure: number;
    constructor(parameters?: Record<string, unknown>);
    setClearColor(color: number, alpha?: number): void;
    setPixelRatio(value: number): void;
    setSize(width: number, height: number, updateStyle?: boolean): void;
    render(scene: Scene, camera: PerspectiveCamera): void;
    dispose(): void;
  }

  export class Vector2 {
    x: number;
    y: number;
    set(x: number, y: number): void;
    lerp(vector: Vector2, alpha: number): void;
  }

  export class CanvasTexture {
    anisotropy: number;
    needsUpdate: boolean;
    constructor(canvas: HTMLCanvasElement);
    dispose(): void;
  }

  export class FogExp2 {
    constructor(color: number, density: number);
  }

  export class CylinderGeometry {
    constructor(...args: number[]);
  }

  export class SphereGeometry {
    constructor(...args: number[]);
  }

  export class TorusGeometry {
    constructor(...args: number[]);
  }

  export class CircleGeometry {
    constructor(...args: number[]);
  }

  export class MeshStandardMaterial {
    constructor(parameters?: Record<string, unknown>);
  }

  export class MeshBasicMaterial {
    constructor(parameters?: Record<string, unknown>);
  }

  export class Light extends Object3D {
    intensity: number;
  }

  export class SpotLight extends Light {
    constructor(...args: number[]);
  }

  export class PointLight extends Light {
    constructor(...args: number[]);
  }

  export class HemisphereLight extends Light {
    constructor(...args: number[]);
  }

  export class Clock {
    getElapsedTime(): number;
  }

  export const MathUtils: {
    smoothstep(value: number, min: number, max: number): number;
    lerp(x: number, y: number, t: number): number;
  };

  export const sRGBEncoding: unknown;
  export const ACESFilmicToneMapping: unknown;
}
