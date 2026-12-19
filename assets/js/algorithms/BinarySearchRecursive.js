export function binarySearchRekursif(A, target, left = 0, right = A.length - 1) {
  if (left > right) {
    return -1;
  }

  const middle = Math.floor(left + (right - left) / 2);

  if (A[middle].finalScore === target) {
    return middle;
  } else if (A[middle].finalScore < target) {
    return binarySearchRekursif(A, target, middle + 1, right);
  } else {
    return binarySearchRekursif(A, target, left, middle - 1);
  }
}