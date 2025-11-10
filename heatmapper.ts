// heatmapper.ts

namespace Heatmapper {
  export interface ICoordMap {
    [screenSize: string]: number[][];
  }

  export interface IDimensions {
    width?: number;
    height?: number;
    maxWidth?: number;
    maxHeight?: number;
  }

  export interface IPoint {
    x: number;
    y: number;
  }

  /** --------------------------
   * Internal helpers for window store
   * --------------------------- */
  const _mapKey = (mapId: string) => `_coordMap_${mapId}` as const;

  const _getWinMap = (mapId: string): ICoordMap | undefined => {
    return (window as any)[_mapKey(mapId)] as ICoordMap | undefined;
  };

  const _setWinMap = (mapId: string, map: ICoordMap): void => {
    (window as any)[_mapKey(mapId)] = map;
  };

  const _hasWinMap = (mapId: string): boolean => {
    return _getWinMap(mapId) !== undefined;
  };

  /** --------------------------
   * Public API (unchanged signatures)
   * --------------------------- */
  export const getScreenSize = (trueSize: boolean = true): string => {
    if (document.documentElement && trueSize) {
      return (
        document.documentElement.clientWidth.toString() +
        "x" +
        document.documentElement.clientHeight.toString()
      );
    } else {
      return window.innerWidth.toString() + "x" + window.innerHeight.toString();
    }
  };

  export const getScreenSizes = (mapId: string = "_coordMap_default"): string[] => {
    const stored = (window as any)[`_coordMap_${mapId}`] as ICoordMap | undefined;
    if (mapId && stored) {
      return Object.keys(stored);
    }
    return [getScreenSize(false)];
  };

  export const coordMapToJson = (mapId: string, prettify: boolean = false): string => {
    const map = _getWinMap(mapId);
    if (map) {
      return prettify ? JSON.stringify(map, null, 2) : JSON.stringify(map);
    }
    return "";
  };

  export const loadCoordMaps = (coordMaps: ICoordMap[], mapIds: string[]) => {
    mapIds.forEach((mapId: string, i: number) => {
      if (coordMaps[i]) {
        _setWinMap(mapId, coordMaps[i]);
      }
    });
  };

  export const loadCoordMap = (coordMap: ICoordMap, mapId: string) => _setWinMap(mapId, coordMap);

  export const getCoordMap = (mapId: string = "default"): ICoordMap | false => _getWinMap(mapId) || false;

  export const generateCoordMap = (mapId: string = "default") => {
    let screenSize: string = getScreenSize();
    if (_hasWinMap(mapId)) {
      return false;
    }

    const coordMap: ICoordMap = {};
    _setWinMap(mapId, coordMap);

    // Keep track of screen size on resize using "false" variant to match drawing usage.
    window.addEventListener("resize", () => (screenSize = getScreenSize(false)));

    let hoverTimer: number | undefined;
    let hoverTime: number = 0;

    document.addEventListener("mousemove", (event: MouseEvent) => {
      if (hoverTimer !== undefined) {
        window.clearInterval(hoverTimer);
      }
      hoverTime = 0;

      const store = _getWinMap(mapId)!;
      if (!(screenSize in store)) {
        store[screenSize] = [];
      }

      // Use client + scroll to get absolute page coordinates
      let x: number = event.clientX + window.scrollX;
      let y: number = event.clientY + window.scrollY;

      store[screenSize].push([x, y]);

      hoverTimer = window.setInterval(() => {
        const s = _getWinMap(mapId)!;
        s[screenSize].push([x, y]);
        hoverTime++;
        if (hoverTime > 5 && hoverTimer !== undefined) {
          window.clearInterval(hoverTimer);
          hoverTimer = undefined;
        }
      }, 1000);
    });
  };

  export const generateHeatMap = (
    dest?: string | HTMLElement,
    dimensions?: IDimensions,
    mapIds: string[] = ["default"],
    screenSize?: string
  ) => {
    const firstId = mapIds[0];
    const firstMap = _getWinMap(firstId);
    if (!firstMap) {
      return false;
    }

    // Read frequency at capture-time size by default
    if (!screenSize) {
      screenSize = getScreenSize(false);
    }
    if (!firstMap[screenSize]) {
      return false;
    }

    const canvas: HTMLCanvasElement = document.createElement("canvas");
    const [sw, sh]: number[] = getScreenSize().split("x").map((sz: string) => Number(sz));

    // Compute deterministic canvas size
    const sr = sw / sh;
    const srr = sh / sw;

    let finalWidth: number = sw;
    let finalHeight: number = sh;

    if (dimensions) {
      // Prefer explicit width/height if both provided
      if (typeof dimensions.width === "number" && typeof dimensions.height === "number") {
        finalWidth = dimensions.width;
        finalHeight = dimensions.height;
      } else if (dimensions.maxWidth || dimensions.maxHeight) {
        const maxW = dimensions.maxWidth ?? 0;
        const maxH = dimensions.maxHeight ?? 0;
        const smallest = maxW > maxH ? maxH : maxW;

        if (sr === 1) {
          finalWidth = smallest || sw;
          finalHeight = smallest || sh;
        } else if (sr > 1 && maxW) {
          finalWidth = maxW;
          finalHeight = maxW * srr;
        } else if (maxH) {
          finalHeight = maxH;
          finalWidth = maxH * sr;
        } else {
          // fallback
          finalWidth = maxW || sw;
          finalHeight = (maxW || sw) * srr;
        }
      } else if (typeof dimensions.width === "number") {
        finalWidth = dimensions.width;
        finalHeight = Math.round(dimensions.width * srr);
      } else if (typeof dimensions.height === "number") {
        finalHeight = dimensions.height;
        finalWidth = Math.round(dimensions.height * sr);
      }
    }

    // Assign canvas size as integers
    canvas.width = Math.round(finalWidth);
    canvas.height = Math.round(finalHeight);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return false;
    }

    const wr: number = finalWidth / sw;
    const hr: number = finalHeight / sh;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.filter = "blur(5px)";

    // Lower alpha reduces over-saturation when combining multiple maps
    const alphaPerMap: number = 0.1 / mapIds.length;

    // Draw blobs for each map
    mapIds.forEach((mid: string) => {
      const cm = _getWinMap(mid);
      if (!cm || !cm[screenSize!]) return;

      const points = cm[screenSize!];
      for (let i = 0; i < points.length; i++) {
        let [x, y]: number[] = points[i];
        x = x * wr;
        y = y * hr;
        ctx.fillStyle = `rgba(0, 0, 0, ${alphaPerMap})`;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, 2 * Math.PI);
        ctx.fill();
      }
    });

    // Build vertical gradient lookup (1px wide, 256 tall)
    const levels: number = 256;
    const gradientCanvas: HTMLCanvasElement = document.createElement("canvas");
    gradientCanvas.width = 1;
    gradientCanvas.height = levels;

    const gradientCtx = gradientCanvas.getContext("2d");
    if (!gradientCtx) {
      return false;
    }

    const gradientStops: Array<[number, string]> = [
      [0.4, "blue"],
      [0.5, "cyan"],
      [0.6, "lime"],
      [0.8, "yellow"],
      [1.0, "red"],
    ];

    const gradient: CanvasGradient = gradientCtx.createLinearGradient(0, 0, 0, levels);
    for (const [pos, color] of gradientStops) {
      gradient.addColorStop(pos, color);
    }

    gradientCtx.fillStyle = gradient;
    gradientCtx.fillRect(0, 0, 1, levels);

    const gradientPixels: Uint8ClampedArray = gradientCtx.getImageData(0, 0, 1, levels).data;
    const imageData: ImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels: Uint8ClampedArray = imageData.data;

    // Map alpha to gradient color
    for (let px = 0; px < pixels.length; px += 4) {
      const a = pixels[px + 3] / 255; // normalized alpha
      const colorOffset: number = Math.min(255, Math.max(0, Math.floor(a * 255)));
      const gpIndex = colorOffset * 4;
      pixels[px + 0] = gradientPixels[gpIndex + 0]; // R
      pixels[px + 1] = gradientPixels[gpIndex + 1]; // G
      pixels[px + 2] = gradientPixels[gpIndex + 2]; // B
      // keep original alpha or set opaque:
      // pixels[px + 3] = 255;
    }

    ctx.putImageData(imageData, 0, 0);
    const output: string = canvas.toDataURL("image/png");

    if (dest) {
      let destElement: HTMLElement | null = null;
      if (typeof dest === "string") {
        if (dest.startsWith("#") || dest.startsWith(".")) {
          destElement = document.querySelector<HTMLElement>(dest);
        } else {
          destElement = document.getElementById(dest);
        }
      } else {
        destElement = dest;
      }
      if (destElement) {
        destElement.innerHTML = `${output}`;
      }
    }
    return output;
  };
}