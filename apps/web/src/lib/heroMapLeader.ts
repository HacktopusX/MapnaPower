import { IRAN_MAP_HEIGHT } from "@/lib/iranMap";
import type { HeroPowerPlant } from "@/lib/heroPowerPlants";

export type LeaderLayout = {
  pathD: string;
  dot: { x: number; y: number };
  card: { x: number; y: number };
  cardTransform: string;
};

type MapEdge = "top" | "bottom" | "left" | "right";

const CARD_WIDTH = 168;
const MAP_EDGE_PAD = 18;

function pickExitEdge(point: Pick<HeroPowerPlant, "x" | "y">): MapEdge {
  const px = point.x;
  const py = (point.y / IRAN_MAP_HEIGHT) * 100;

  const distances: Array<{ edge: MapEdge; distance: number }> = [
    { edge: "top", distance: py },
    { edge: "bottom", distance: 100 - py },
    { edge: "left", distance: px },
    { edge: "right", distance: 100 - px },
  ];

  return distances.sort((a, b) => a.distance - b.distance)[0].edge;
}

function cardTransformForEdge(edge: MapEdge) {
  switch (edge) {
    case "top":
      return "translate(-50%, -100%)";
    case "bottom":
      return "translate(-50%, 0)";
    case "left":
      return "translate(-100%, -50%)";
    case "right":
      return "translate(0, -50%)";
  }
}

function buildPath(points: Array<{ x: number; y: number }>) {
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join(" ");
}

export function computeLeaderLayout(
  point: Pick<HeroPowerPlant, "x" | "y">,
  mapWidth: number,
  mapHeight: number,
): LeaderLayout {
  const dot = {
    x: (point.x / 100) * mapWidth,
    y: (point.y / IRAN_MAP_HEIGHT) * mapHeight,
  };

  const edge = pickExitEdge(point);
  const alongShift = dot.x < mapWidth / 2 ? -CARD_WIDTH * 0.16 : CARD_WIDTH * 0.16;

  let card = { x: dot.x, y: dot.y };
  let pathPoints: Array<{ x: number; y: number }> = [dot];

  switch (edge) {
    case "top": {
      card = { x: dot.x + alongShift, y: -MAP_EDGE_PAD };
      pathPoints = [dot, { x: dot.x, y: 0 }, { x: card.x, y: 0 }, card];
      break;
    }
    case "bottom": {
      card = { x: dot.x + alongShift, y: mapHeight + MAP_EDGE_PAD };
      pathPoints = [dot, { x: dot.x, y: mapHeight }, { x: card.x, y: mapHeight }, card];
      break;
    }
    case "left": {
      card = { x: -MAP_EDGE_PAD, y: dot.y };
      pathPoints = [dot, { x: 0, y: dot.y }, card];
      break;
    }
    case "right": {
      card = { x: mapWidth + MAP_EDGE_PAD, y: dot.y };
      pathPoints = [dot, { x: mapWidth, y: dot.y }, card];
      break;
    }
  }

  return {
    pathD: buildPath(pathPoints),
    dot,
    card,
    cardTransform: cardTransformForEdge(edge),
  };
}
