import { useEffect, useRef, useState } from "react";
import type { Bounds, Vec } from "../type";

const NAMES = ["i", "j", "x", "y"];
const amal = ["a × b", "a ÷ b", "a - b", "a + b"];

type SelectOption = {
  value: string;
  short: string;
  label: string;
};

type SelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder: string;
};

function Select({ value, onChange, options, placeholder }: SelectProps) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={boxRef} className="relative flex-1">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full border border-(--mainColor) font-bold text-[#9a9aa5] flex items-center justify-between rounded-lg px-2 py-1 ${
          open ? "shadow-[0_0_8px_var(--mainColor)]" : ""
        }`}
      >
        <span>{selected ? selected.short : placeholder}</span>
        <span>▾</span>
      </button>

      {open && (
        <div className="absolute bottom-full inset-s-0 z-20 w-full mb-1 flex flex-col gap-1">
          {options.map((option) => (
            <button
              type="button"
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
              className="w-full text-start border border-(--mainColor) rounded-lg bg-[#17171f] text-[#9a9aa5] font-bold px-2 py-1 hover:bg-(--mainColor) hover:text-white"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

type uiProps = {
  mokh: Vec[];
  COLORS: string[];
  setMokh: React.Dispatch<React.SetStateAction<Vec[]>>;
  bounds: Bounds;
};

export default function Ui({ mokh, COLORS, setMokh, bounds }: uiProps) {
  const [Hamal, setHamal] = useState<number | null>(null);
  const [selectA, setSelectA] = useState<string>("");
  const [selectB, setSelectB] = useState<string>("");
  const [ternButton, setTernButton] = useState<boolean>(false);
  const [inputs, setInputs] = useState<Record<string, string>>({
    i: "",
    j: "",
    x: "",
    y: "",
  });
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const dellit_all = () => {
    setMokh([]);
  };

  function change(name: string, value: string) {
    const next = { ...inputs, [name]: value };
    setInputs(next);
    setTernButton(Object.values(next).every((v) => v !== ""));
  }

  function nextInput(e: React.KeyboardEvent<HTMLInputElement>, name: string) {
    if (e.key !== "Enter") return;

    const nextName = NAMES[NAMES.indexOf(name) + 1];
    if (nextName) inputRefs.current[nextName]?.focus();
  }

  function add() {
    if (!Object.values(inputs).every((v) => v !== "")) return;

    const x = Number(inputs.x);
    const y = Number(inputs.y);
    const i = Number(inputs.i);
    const j = Number(inputs.j);

    const x2 = x + i;
    const y2 = y + j;

    if (
      x < bounds.minX ||
      x > bounds.maxX ||
      y < bounds.minY ||
      y > bounds.maxY ||
      x2 < bounds.minX ||
      x2 > bounds.maxX ||
      y2 < bounds.minY ||
      y2 > bounds.maxY
    ) {
      alert("بیشتر از حد مجاز است، صفحه محدودیت دارد");
      return;
    }

    const usedColors = mokh.map((v) => v.color);
    const color = COLORS.find((c) => !usedColors.includes(c));
    if (!color) return;

    setMokh((prev) => [
      {
        from: { x, y },
        to: { x: x2, y: y2 },
        color,
      },
      ...prev,
    ]);

    setInputs({ i: "", j: "", x: "", y: "" });
    setTernButton(false);
  }

  const vectorOptions = mokh.map((_, index) => {
    return {
      value: String(index),
      short: `X${index + 1}`,
      label: `X${index + 1}`,
    };
  });

  const formatVec = (x: number, y: number) =>
    `${x}i ${y >= 0 ? "+" : "-"} ${Math.abs(y)}j`;

  const vectorA = selectA !== "" ? mokh[Number(selectA)] : undefined;
  const vectorB = selectB !== "" ? mokh[Number(selectB)] : undefined;

  const ax = vectorA ? Math.round(vectorA.to.x - vectorA.from.x) : 0;
  const ay = vectorA ? Math.round(vectorA.to.y - vectorA.from.y) : 0;
  const bx = vectorB ? Math.round(vectorB.to.x - vectorB.from.x) : 0;
  const by = vectorB ? Math.round(vectorB.to.y - vectorB.from.y) : 0;

  const nameA = `X${Number(selectA) + 1}`;
  const nameB = `X${Number(selectB) + 1}`;

  const lineA = vectorA ? `${nameA} = ${formatVec(ax, ay)}` : "";
  const lineB = vectorB ? `${nameB} = ${formatVec(bx, by)}` : "";

  let answer = "";
  let result: { x: number; y: number } | null = null;

  if (vectorA && vectorB && Hamal !== null) {
    if (Hamal === 3 || Hamal === 2) {
      const sx = Hamal === 3 ? ax + bx : ax - bx;
      const sy = Hamal === 3 ? ay + by : ay - by;
      const sign = Hamal === 3 ? "+" : "-";
      answer = `|${nameA} ${sign} ${nameB}| = ${formatVec(sx, sy)}`;
      result = { x: sx, y: sy };
    } else if (Hamal === 0) {
      const cross = ax * by - ay * bx;
      answer = `${nameA} × ${nameB} = ${cross}`;
    } else {
      if (bx === 0 || by === 0) {
        answer = `${nameA} ÷ ${nameB} = تعریف نشده`;
      } else {
        const qx = Math.round((ax / bx) * 100) / 100;
        const qy = Math.round((ay / by) * 100) / 100;
        answer = `|${nameA} ÷ ${nameB}| = ${formatVec(qx, qy)}`;
        result = { x: qx, y: qy };
      }
    }
  }

  function rasm() {
    if (!result) return;

    const x = 0;
    const y = 0;
    const x2 = result.x;
    const y2 = result.y;

    if (
      x < bounds.minX ||
      x > bounds.maxX ||
      y < bounds.minY ||
      y > bounds.maxY ||
      x2 < bounds.minX ||
      x2 > bounds.maxX ||
      y2 < bounds.minY ||
      y2 > bounds.maxY
    ) {
      alert("بیشتر از حد مجاز است، صفحه محدودیت دارد");
      return;
    }

    const usedColors = mokh.map((v) => v.color);
    const color = COLORS.find((c) => !usedColors.includes(c));
    if (!color) return;

    setMokh((prev) => [
      {
        from: { x, y },
        to: { x: x2, y: y2 },
        color,
      },
      ...prev,
    ]);

    setSelectA("");
    setSelectB("");
    setHamal(null);
  }

  return (
    <aside className="w-1/4 min-w-64 max-w-96 h-full shrink-0 p-2">
      <div
        dir="rtl"
        className="border-main rounded-2xl h-full flex flex-col gap-3 overflow-y-auto p-4"
      >
        <div className="flex justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl text-white">بردارها</span>
            <span className="text-sm text-gray-400">
              {mokh.length} از {COLORS.length}
            </span>
          </div>
          <span
            onClick={dellit_all}
            className="h-[5vh] w-[5vh] rounded-lg border-main text-[#a855f7] flex justify-center items-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              height="24px"
              width="24px"
              fill={`var(--mainColor)`}
            >
              <path d="M9.4,16.5L12,13.9l2.6,2.6L16,15.1l-2.6-2.6L16,9.9L14.6,8.5L12,11.1L9.4,8.5L8,9.9l2.6,2.6L8,15.1l1.4,1.4ZM7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM7,6V19V6Z" />
            </svg>
          </span>
        </div>
        <div className="border-dashed border border-[#9a9aa575] p-2 rounded-lg">
          <div dir="ltr" className="grid grid-cols-2 grid-rows-3 gap-2">
            {NAMES.map((name, index) => (
              <label
                key={index}
                className="rounded-lg p-2 bg-[#17171f] flex gap-2 text-[#9a9aa5] border border-transparent focus-within:border-(--mainColor) focus-within:shadow-[0_0_8px_var(--mainColor)] focus-within:text-white"
              >
                <span>{name}:</span>
                <input
                  ref={(el) => {
                    inputRefs.current[name] = el;
                  }}
                  type="number"
                  value={inputs[name]}
                  onChange={(e) => change(name, e.target.value)}
                  onKeyDown={(e) => nextInput(e, name)}
                  className="flex-1 w-full min-w-0 bg-transparent outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
              </label>
            ))}
            <button
              onClick={add}
              className={`col-span-2 rounded-lg flex items-center justify-center btn-click font-bold ${
                ternButton
                  ? "bg-(--mainColor) text-(--bgColor) shadow-[0_0_8px_var(--mainColor)]"
                  : "bg-[color-mix(in_srgb,var(--mainColor)_40%,transparent)] text-(--bgColor)/60"
              }`}
            >
              افزودن
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-2 overflow-x-scroll scrollbar-none mt-2 h-35">
          {mokh.map((e, index) => {
            const dx = Math.round(e.to.x - e.from.x);
            const dy = Math.round(e.to.y - e.from.y);
            return (
              <div
                key={index}
                className="bg-[#17171f] rounded-lg flex flex-row items-center gap-2 p-3"
              >
                <span
                  className="inline-block w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: e.color }}
                ></span>
                <span className="text-white font-bold whitespace-nowrap">
                  X{index + 1} = {dx}i {dy >= 0 ? "+" : "-"} {Math.abs(dy)}j
                </span>
                <button
                  onClick={() =>
                    setMokh((prev) => prev.filter((_, i) => i !== index))
                  }
                  type="button"
                  className="flex items-center justify-center ms-auto shrink-0"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    height="16px"
                    width="16px"
                    fill="white"
                  >
                    <path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
        <span className="h-0.5 w-full bg-[#9a9aa5] rounded-lg"></span>
        <div>
          <span className="font-bold text-lg">محاسبه</span>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            {amal.map((e, index) => {
              return (
                <button
                  key={index}
                  onClick={() => setHamal(index)}
                  className={`w-full min-w-0 text-white font-bold border border-(--mainColor) rounded-lg py-1 px-2 ${
                    index === Hamal
                      ? "bg-(--mainColor) shadow-[0_0_8px_var(--mainColor)]"
                      : ""
                  }`}
                >
                  {e}
                </button>
              );
            })}
          </div>
          <div className="flex my-2 gap-2">
            <Select
              value={selectA}
              onChange={setSelectA}
              options={vectorOptions}
              placeholder="a"
            />
            <Select
              value={selectB}
              onChange={setSelectB}
              options={vectorOptions}
              placeholder="b"
            />
          </div>
          <div
            dir="ltr"
            className="w-full h-20 bg-[#17171f] rounded-lg px-3 py-2 flex flex-col justify-center"
          >
            <span className="text-sm text-[#9a9aa5] font-bold">{lineA}</span>
            <span className="text-sm text-[#9a9aa5] font-bold">{lineB}</span>
            <span className="text-lg text-(--mainColor) font-extrabold leading-7">
              {answer}
            </span>
          </div>
          <button
            onClick={rasm}
            className="bg-(--mainColor) w-full items-center justify-center rounded-lg my-2"
          >
            نمایش اعملیات
          </button>
        </div>
      </div>
    </aside>
  );
}
