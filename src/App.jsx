import ClickTracker from "./components/ClickTracker.jsx";
import ColorChanger from "./components/ColorChanger.jsx";

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-10 rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/80 ring-1 ring-slate-200 sm:p-10">
        <header className="space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            React Interactive Assignment
          </p>
          <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
            Click Tracker and Color Changer
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600">
            Learn how event handlers, useState, and passing parameters work in
            React.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-2">
          <ClickTracker />
          <ColorChanger />
        </div>
      </div>
    </div>
  );
}

export default App;
