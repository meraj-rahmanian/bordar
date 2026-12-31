import { useEffect, useRef, useState } from "react";
import { COLORS } from "../constants";
import type { Bounds, Point, Vec } from "../type";

const UNIT = 40;

type PlaneProps = {
  mokh: Vec[];
  setMokh: React.Dispatch<React.SetStateAction<Vec[]>>;
  setBounds: React.Dispatch<React.SetStateAction<Bounds>>;
};

export default function Plane({ mokh, setMokh, setBounds }: PlaneProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });

    observer.observe(svgRef.current!.parentElement!);
    return () => observer.disconnect();
  }, []);

  function getLines() {
    const rows: number[] = [];
    const cols: number[] = [];

    const rowCount = Math.ceil(size.height / UNIT);
    const colCount = Math.ceil(size.width / UNIT);

    for (let i = 0; i <= rowCount; i++) rows.push(i * UNIT);
    for (let i = 0; i <= colCount; i++) cols.push(i * UNIT);

    return { rows, cols };
  }

  const { rows, cols } = getLines();

  const middleRow = Math.floor(rows.length / 2);
  const middleCol = Math.floor(cols.length / 2);

  const bounds: Bounds = {
    minX: -middleCol,
    maxX: size.width / UNIT - middleCol,
    minY: middleRow - size.height / UNIT,
    maxY: middleRow,
  };

  useEffect(() => {
    setBounds(bounds);
  }, [size]);

  const [mouse, setMouse] = useState<{ x: number; y: number } | null>(null);
  const [start, setStart] = useState<Point | null>(null);

  function handleMouseMove(e: React.MouseEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    setMouse({ x: e.clientX - box.left, y: e.clientY - box.top });
  }

  function rasm(e: React.MouseEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const clicked: Point = {
      x: (e.clientX - box.left - cols[middleCol]) / UNIT,
      y: (rows[middleRow] - (e.clientY - box.top)) / UNIT,
    };

    if (start === null) {
      setStart(clicked);
      return;
    }

    const usedColors = mokh.map((v) => v.color);
    const freeColors = COLORS.filter((c) => !usedColors.includes(c));
    const color = freeColors[Math.floor(Math.random() * freeColors.length)];

    if (!color) {
      alert("حداکثر تعداد بردار");
      setStart(null);
      return;
    }

    setMokh((prev) => [
      {
        from: start,
        to: clicked,
        color,
      },
      ...prev,
    ]);

    setStart(null);
  }

  function toScreen(p: Point) {
    return {
      px: cols[middleCol] + p.x * UNIT,
      py: rows[middleRow] - p.y * UNIT,
    };
  }

  const startPos = start ? toScreen(start) : null;

  return (
    <svg
      ref={svgRef}
      width={size.width}
      height={size.height}
      style={{
        display: "#0f0f14",
        background: "#0f0f14",
      }}
      onClick={rasm}
      onMouseMove={handleMouseMove}
    >
      <defs>
        <marker
          id="arrow"
          markerWidth="5"
          markerHeight="5"
          refX="0.2"
          refY="2.5"
          orient="auto"
        >
          <path d="M0,1.2 L5,2.5 L0,3.8 Z" fill="context-stroke" />
        </marker>
      </defs>

      {rows.map((y, index) => (
        <line
          key={`row-${index}`}
          x1={0}
          y1={y}
          x2={size.width}
          y2={y}
          stroke={index === middleRow ? "white" : "#444"}
          strokeWidth={index === middleRow ? 3 : 1}
        />
      ))}

      {cols.map((x, index) => (
        <line
          key={`col-${index}`}
          x1={x}
          y1={0}
          x2={x}
          y2={size.height}
          stroke={index === middleCol ? "white" : "#444"}
          strokeWidth={index === middleCol ? 3 : 1}
        />
      ))}

      {mokh.map((v, index) => {
        const from = toScreen(v.from);
        const to = toScreen(v.to);
        const glow = `drop-shadow(0 0 1px ${v.color}) drop-shadow(0 0 2.5px ${v.color})`;

        return (
          <g key={index}>
            <line
              x1={from.px}
              y1={from.py}
              x2={to.px}
              y2={to.py}
              stroke={v.color}
              strokeWidth={4.5}
              markerEnd="url(#arrow)"
              style={{ filter: glow }}
            />
            <circle
              cx={from.px}
              cy={from.py}
              r={5}
              fill={v.color}
              style={{ filter: glow }}
            />
          </g>
        );
      })}

      {startPos && (
        <circle cx={startPos.px} cy={startPos.py} r={5} fill="white" />
      )}

      {startPos && mouse && (
        <line
          x1={startPos.px}
          y1={startPos.py}
          x2={mouse.x}
          y2={mouse.y}
          stroke="white"
          strokeWidth={2}
        />
      )}
    </svg>
  );
}
