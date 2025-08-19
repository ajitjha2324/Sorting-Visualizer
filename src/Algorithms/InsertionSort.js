export function getInsertionSortAnimations(array) {
  const animations = [];
  let n = array.length;
  for (let i = 1; i < n; i++) {
    let key = array[i];
    let j = i - 1;
    while (j >= 0 && array[j] > key) {
      animations.push(["compare", j, j + 1]);
      animations.push(["swap", j, j + 1]);
      array[j + 1] = array[j];
      j--;
    }
    array[j + 1] = key;
  }
  return animations;
}
