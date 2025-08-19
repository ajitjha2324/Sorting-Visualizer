export function getSelectionSortAnimations(array) {
  const animations = [];
  let n = array.length;
  for (let i = 0; i < n; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      animations.push(["compare", j, minIdx]);
      animations.push(["revert", j, minIdx]);
      if (array[j] < array[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      animations.push(["swap", i, minIdx]);
      let temp = array[i];
      array[i] = array[minIdx];
      array[minIdx] = temp;
    }
  }
  return animations;
}
