/** Simplified Iran outline (Natural Earth 110m, Mercator fit to 100×72). */
export const IRAN_MAP_VIEWBOX = "0 0 100 72";

export const IRAN_MAP_WIDTH = 100;
export const IRAN_MAP_HEIGHT = 72;

export const IRAN_MAP_PATH =
  "M28.728,49.392L26.452,46.875L26.407,44.32L25.083,44.32L25.767,40.813L23.639,37.106L18.58,34.411L15.708,29.696L16.675,25.789L18.743,24.048L18.431,21.088L15.723,19.561L13.044,13.419L10.782,9.244L11.601,7.616L10.306,1.525L13.134,0L13.788,2.023L15.886,4.484L18.714,5.184L20.217,5.032L25.083,1.099L26.63,0.7L27.85,2.276L26.437,4.906L29.011,7.67L30.038,7.411L31.347,11.279L35.261,12.364L38.133,14.961L44.011,15.852L50.469,14.488L50.871,13.269L54.501,12.267L57.433,9.279L60.201,9.43L62.016,8.453L64.947,8.942L69.531,11.588L72.819,12.161L77.551,16.741L80.632,16.924L80.989,21.234L79.307,27.522L78.176,31.153L79.977,31.884L78.206,34.586L79.56,38.505L79.888,41.594L83.012,42.414L83.355,45.518L79.605,49.86L81.643,52.354L83.31,55.209L87.268,57.279L87.372,61.392L89.352,62.148L89.694,64.283L83.742,66.668L82.179,72L74.397,70.616L69.888,69.562L65.23,68.972L63.474,63.311L61.495,62.486L58.311,63.319L54.144,65.559L49.1,64.025L44.918,60.454L40.945,59.126L38.177,54.667L35.127,48.333L32.91,49.11L30.276,47.524Z";

export type IranMapPoint = {
  id: string;
  x: number;
  y: number;
};

/** Geo → SVG projection matching the Natural Earth 110m fit above. */
export function projectGeoToIranMap(lat: number, lng: number): { x: number; y: number } {
  const minLng = 44.03;
  const maxLng = 63.42;
  const minLat = 25.06;
  const maxLat = 39.78;

  const x = 10 + ((lng - minLng) / (maxLng - minLng)) * 80;
  const y = 4 + ((maxLat - lat) / (maxLat - minLat)) * 64;

  return {
    x: Math.round(x * 10) / 10,
    y: Math.round(y * 10) / 10,
  };
}

export function toIranMapPercent(point: Pick<IranMapPoint, "x" | "y">) {
  return {
    left: `${point.x}%`,
    top: `${(point.y / IRAN_MAP_HEIGHT) * 100}%`,
  };
}

export type IranMapVariant = "light" | "dark";

export const IRAN_MAP_VARIANTS: Record<
  IranMapVariant,
  { fill: string; stroke: string; strokeWidth: number }
> = {
  light: {
    fill: "rgba(10,22,40,0.06)",
    stroke: "rgba(10,22,40,0.15)",
    strokeWidth: 0.5,
  },
  dark: {
    fill: "rgba(255,255,255,0.08)",
    stroke: "rgba(255,255,255,0.35)",
    strokeWidth: 0.55,
  },
};
