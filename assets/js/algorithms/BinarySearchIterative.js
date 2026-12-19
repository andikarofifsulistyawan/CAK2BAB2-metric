export function binarySearchIteratif(A, target) {
  let left = 0;
  let right = A.length - 1;
  let middle;

  while (left <= right) {
    middle = Math.floor(left + (right - left) / 2);

    if (A[middle].finalScore === target) {
        return middle;
    } else if (A[middle].finalScore < target) {
      left = middle + 1;
    } else {
      right = middle - 1;
    }
  }

  return -1;
}