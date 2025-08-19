export function getHeapSortAnimations(array) {
  const animations = [];
  let n = array.length;

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(array, n, i, animations);
  }

  // Extract elements one by one
  for (let i = n - 1; i > 0; i--) {
    animations.push(["swap", 0, i]);
    [array[0], array[i]] = [array[i], array[0]];
    heapify(array, i, 0, animations);
  }

  return animations;
}

function heapify(arr, n, i, animations) {
  let largest = i;
  let left = 2 * i + 1;
  let right = 2 * i + 2;

  if (left < n) {
    animations.push(["compare", left, largest]);
    animations.push(["revert", left, largest]);
    if (arr[left] > arr[largest]) {
      largest = left;
    }
  }

  if (right < n) {
    animations.push(["compare", right, largest]);
    animations.push(["revert", right, largest]);
    if (arr[right] > arr[largest]) {
      largest = right;
    }
  }

  if (largest !== i) {
    animations.push(["swap", i, largest]);
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest, animations);
  }
}
