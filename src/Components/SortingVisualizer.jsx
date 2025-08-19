import "./SortingVisualizer.css";

export default function SortingVisualizer() {
  const bars = Array.from({ length: 50 }, () => Math.floor(Math.random() * 320) + 60);

  return (
    <div className="sv-shell">
      {/* Header */}
      <header className="sv-header">
        <h1>Sorting Visualizer</h1>
        <button>Generate New Array</button>
      </header>

      {/* Bars (fills all remaining height) */}
      <main className="sv-main">
        <div className="sv-bars">
          {bars.map((h, i) => (
            <div key={i} className="sv-bar" style={{ height: `${h}px` }} />
          ))}
        </div>
      </main>

      {/* Compact footer */}
      <footer className="sv-footer">
        <button>Bubble</button>
        <button>Selection</button>
        <button>Insertion</button>
        <button>Merge</button>
        <button>Quick</button>
        <button>Heap</button>
      </footer>
    </div>
  );
}
