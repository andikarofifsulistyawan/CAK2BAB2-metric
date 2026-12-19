import { binarySearchIteratif } from "../algorithms/BinarySearchIterative.js";
import { binarySearchRekursif } from "../algorithms/BinarySearchRecursive.js";

export class SearchService {
  search(records, target, algorithm) {
    const searchFunction = algorithm === "recursive"
      ? binarySearchRekursif
      : binarySearchIteratif;

    const start = performance.now();
    const index = searchFunction(records, target);
    const durationMs = performance.now() - start;

    return {
      index,
      found: index !== -1,
      record: index === -1 ? null : records[index],
      durationMs,
      algorithm,
    };
  }
}