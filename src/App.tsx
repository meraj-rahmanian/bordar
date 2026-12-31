import { useState } from "react";
import Plane from "./components/Plane";
import Ui from "./components/ui";
import { COLORS } from "./constants";
import type { Bounds, Vec } from "./type";

export default function App() {
  const [mokh, setMokh] = useState<Vec[]>([]);
  const [bounds, setBounds] = useState<Bounds>({
    minX: 0,
    maxX: 0,
    minY: 0,
    maxY: 0,
  });

  return (
    <div dir="rtl" className="flex h-screen overflow-hidden pt-9">
      <Ui mokh={mokh} COLORS={COLORS} setMokh={setMokh} bounds={bounds} />
      <main className="flex-1 min-w-0 overflow-hidden">
        <Plane mokh={mokh} setMokh={setMokh} setBounds={setBounds} />
      </main>
    </div>
  );
}
