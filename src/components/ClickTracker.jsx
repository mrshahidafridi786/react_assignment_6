import { useState } from "react";

function ClickTracker() {
  const [clickCount, setClickCount] = useState(0);
  const buttons = ["Like", "Share", "Subscribe"];

  return (
    <section className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm shadow-slate-200/60">
      <div className="mb-5">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
          Click Tracker
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-slate-900">
          Total Clicks: {clickCount}
        </h2>
      </div>

      <div className="flex flex-wrap gap-3">
        {buttons.map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => setClickCount((current) => current + 1)}
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}

export default ClickTracker;
