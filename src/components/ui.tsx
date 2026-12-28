import type { Vec } from "../type";

type uiProps = {
  mokh: Vec[];
  COLORS: string[];
  setMokh: React.Dispatch<React.SetStateAction<Vec[]>>;
};

export default function Ui({ mokh, COLORS, setMokh }: uiProps) {
  const dellit_all = () => {
    setMokh([]);
  };

  return (
    <aside className="w-1/4 min-w-64 max-w-96 h-screen shrink-0 p-2">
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
            {["i", "j", "x", "y"].map((name, index) => (
              <label
                key={index}
                className="rounded-lg p-2 bg-[#17171f] flex gap-2 text-[#9a9aa5] border border-transparent focus-within:border-(--mainColor) focus-within:shadow-[0_0_8px_var(--mainColor)] focus-within:text-white"
              >
                <span>{name}:</span>
                <input
                  type="number"
                  className="flex-1 w-full min-w-0 bg-transparent outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
              </label>
            ))}
            <button className="col-span-2 bg-(--mainColor) rounded-lg flex items-center justify-center btn-click text-(--bgColor) font-bold">
              افزودن
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
