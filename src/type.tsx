export type Point = {
  x: number;
  y: number;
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


