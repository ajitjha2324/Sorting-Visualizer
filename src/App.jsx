import React, { useEffect, useState } from "react";
import "./App.css";

// be sure the folder name/casing matches exactly: src/Algorithms/...
import { getBubbleSortAnimations } from "./Algorithms/BubbleSort";
import { getSelectionSortAnimations } from "./Algorithms/SelectionSort";
import { getInsertionSortAnimations } from "./Algorithms/InsertionSort";
import { getMergeSortAnimations } from "./Algorithms/MergeSort";
import { getQuickSortAnimations } from "./Algorithms/QuickSort";
import { getHeapSortAnimations } from "./Algorithms/HeapSort";

const DEFAULT_SIZE = 50;
const DEFAULT_SPEED = 40; // ms per step (lower = faster)

export default function App() {
  const [array, setArray] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [speed, setSpeed] = useState(DEFAULT_SPEED);

  useEffect(() => {
    resetArray();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  function resetArray() {
    if (isSorting) return;
    const next = Array.from({ length: size }, () => randInt(20, 420));
    setArray(next);
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function run(algo) {
    if (isSorting) return;
    setIsSorting(true);

    const snapshot = array.slice();
    let animations = [];
    switch (algo) {
      case "bubble":
        animations = getBubbleSortAnimations(snapshot);
        break;
      case "selection":
        animations = getSelectionSortAnimations(snapshot);
        break;
      case "insertion":
        animations = getInsertionSortAnimations(snapshot);
        break;
      case "merge":
        animations = getMergeSortAnimations(snapshot);
        break;
      case "quick":
        animations = getQuickSortAnimations(snapshot);
        break;
      case "heap":
        animations = getHeapSortAnimations(snapshot);
        break;
      default:
        setIsSorting(false);
        return;
    }

    animate(animations);
  }

  function animate(animations) {
    // We’ll update the array for swaps/overwrites and temporarily color bars for compares.
    const local = array.slice();
    const total = animations.length;

    animations.forEach((step, idx) => {
      const [action, a, bOrVal] = step;

      setTimeout(() => {
        const bars = document.getElementsByClassName("array-bar");

        if (action === "compare") {
          const b = bOrVal;
          if (bars[a]) bars[a].style.background = "var(--bar-compare)";
          if (bars[b]) bars[b].style.background = "var(--bar-compare)";
        } else if (action === "revert") {
          const b = bOrVal;
          if (bars[a]) bars[a].style.background = "var(--bar-normal)";
          if (bars[b]) bars[b].style.background = "var(--bar-normal)";
        } else if (action === "swap") {
          const b = bOrVal;
          [local[a], local[b]] = [local[b], local[a]];
          setArray([...local]);
        } else if (action === "overwrite") {
          // merge sort uses: ["overwrite", index, newHeight]
          local[a] = bOrVal;
          setArray([...local]);
        }

        if (idx === total - 1) setIsSorting(false);
      }, idx * Math.max(5, speed));
    });

    // if there are no animations (edge cases)
    if (total === 0) setIsSorting(false);
  }

  // Compute a reasonable bar width from container width
  const BAR_AREA_WIDTH = 960; // px
  const barWidth = Math.max(4, Math.floor(BAR_AREA_WIDTH / size) - 2);

  return (
    <div className="app-shell">
      <header className="header">
        <h1 className="title">Sorting Visualizer</h1>
        <button className="btn primary" onClick={resetArray} disabled={isSorting}>
          Generate New Array
        </button>
      </header>

      <section className="panel">
        <div className="group">
          <label>Array Size: {size}</label>
          <input
            type="range"
            min="10"
            max="150"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            disabled={isSorting}
          />
        </div>

        <div className="group">
          <label>Speed: {speed} ms</label>
          <input
            type="range"
            min="5"
            max="120"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            disabled={isSorting}
          />
        </div>
      </section>

      <div className="visual-card">
        <div className="bars-wrap" style={{ "--bar-w": `${barWidth}px` }}>
          {array.map((h, i) => (
            <div
              key={i}
              className="array-bar"
              style={{ height: `${h}px` }}
              title={h}
            />
          ))}
        </div>
      </div>

      <div className="controls">
        <button className="btn" onClick={() => run("bubble")} disabled={isSorting}>
          Bubble
        </button>
        <button className="btn" onClick={() => run("selection")} disabled={isSorting}>
          Selection
        </button>
        <button className="btn" onClick={() => run("insertion")} disabled={isSorting}>
          Insertion
        </button>
        <button className="btn" onClick={() => run("merge")} disabled={isSorting}>
          Merge
        </button>
        <button className="btn" onClick={() => run("quick")} disabled={isSorting}>
          Quick
        </button>
        <button className="btn" onClick={() => run("heap")} disabled={isSorting}>
          Heap
        </button>
      </div>
    </div>
  );
}
