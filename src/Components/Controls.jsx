import React from "react";

const Controls = () => {
  return (
    <div>
      <button onClick={() => alert("Generate New Array")}>Generate Array</button>
      <button onClick={() => alert("Start Bubble Sort")}>Bubble Sort</button>
      <button onClick={() => alert("Start Quick Sort")}>Quick Sort</button>
    </div>
  );
};

export default Controls;
