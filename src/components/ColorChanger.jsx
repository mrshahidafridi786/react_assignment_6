import { useState } from "react";

const colorButtons = [
  { label: "Red", value: "Red" },
  { label: "Blue", value: "Blue" },
  { label: "Green", value: "Green" },
  { label: "Reset", value: "White" },
];

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i += 1) {
    color += letters[Math.floor(Math.random() * letters.length)];
  }
  return color;
}

function ColorChanger() {
  const [currentColor, setCurrentColor] = useState("White");

  const changeColor = (color) => {
    setCurrentColor(color);
  };

  const handleRandom = () => {
    setCurrentColor(getRandomColor());
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm shadow-slate-200/60">
      <div className="mb-5">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
          Background Color Changer
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-slate-900">
          Current Color: {currentColor}
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {colorButtons.map(({ label, value }) => (
          <button
            key={label}
            type="button"
            onClick={() => changeColor(value)}
            className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-900 transition hover:border-slate-400 hover:bg-slate-100"
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={handleRandom}
          className="rounded-2xl border border-slate-200 bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Random Color
        </button>
      </div>

      <div
        className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 text-slate-700"
        style={{ backgroundColor: currentColor.toLowerCase() }}
      >
        <p className="text-sm font-medium">Preview Area</p>
        <p className="mt-2 text-base leading-7 text-slate-600">
          The background color changes instantly when you click a button.
        </p>
      </div>
    </section>
  );
}

export default ColorChanger;
