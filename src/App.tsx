import { useState } from "react";
import Plane from "./components/Plane";
import Ui from "./components/ui";
import { COLORS } from "./constants";
import type { Vec } from "./type";

export default function App() {
  const [mokh, setMokh] = useState<Vec[]>([]);

  return (
    <div dir="rtl" className="flex h-screen overflow-hidden">
      <Ui mokh={mokh} COLORS={COLORS} setMokh={setMokh} />
      <main className="flex-1 min-w-0 overflow-hidden">
        <Plane mokh={mokh} setMokh={setMokh} />
      </main>
    </div>
  );
}