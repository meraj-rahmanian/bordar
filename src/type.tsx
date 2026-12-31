export type Point = {
  x: number;
  y: number;
};

export type Bounds = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
};

export type Vec = {
  from: Point;
  to: Point;
  color: string;
};

export type props = {
    mokh: Vec[],
    COLORS: string[],
}


