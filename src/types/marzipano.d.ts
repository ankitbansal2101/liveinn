declare module "marzipano" {
  export class Viewer {
    constructor(
      element: HTMLElement,
      opts?: {
        controls?: { mouseViewMode?: string };
        stage?: { progressive?: boolean };
      }
    );
    createScene(opts: {
      source: unknown;
      geometry: unknown;
      view: unknown;
      pinFirstLevel?: boolean;
    }): Scene;
    destroy(): void;
    updateSize(): void;
    controls(): {
      enable(): void;
      disable(): void;
    };
    setIdleMovement(timeout: number, movement?: unknown): void;
    stopMovement(): void;
  }

  export class Scene {
    switchTo(opts?: { transitionDuration?: number }): void;
    hotspotContainer(): {
      createHotspot(
        element: HTMLElement,
        coords: { yaw: number; pitch: number }
      ): { destroy(): void };
    };
    view(): RectilinearView;
    lookTo(
      params: { yaw?: number; pitch?: number; fov?: number },
      opts?: { transitionDuration?: number }
    ): void;
    destroy(): void;
  }

  export class EquirectGeometry {
    constructor(levels: { width: number }[]);
  }

  export class RectilinearView {
    constructor(
      params?: { yaw?: number; pitch?: number; fov?: number },
      limiter?: unknown
    );
    setFov(fov: number): void;
    fov(): number;
    yaw(): number;
    pitch(): number;
    setYaw(yaw: number): void;
    setPitch(pitch: number): void;
    offsetFov(offset: number): void;
    static limit: {
      traditional(maxResolution: number, maxVFov: number): unknown;
    };
  }

  export const ImageUrlSource: {
    fromString(url: string): unknown;
  };

  export function autorotate(opts?: {
    yawSpeed?: number;
    targetPitch?: number;
    targetFov?: number;
  }): unknown;

  const Marzipano: {
    Viewer: typeof Viewer;
    Scene: typeof Scene;
    EquirectGeometry: typeof EquirectGeometry;
    RectilinearView: typeof RectilinearView;
    ImageUrlSource: typeof ImageUrlSource;
    autorotate: typeof autorotate;
  };

  export default Marzipano;
}
