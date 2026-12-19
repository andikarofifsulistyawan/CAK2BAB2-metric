import {
  BENCHMARK_SAMPLES,
  BENCHMARK_SIZES,
  DEFAULT_BENCHMARK_SCENARIO,
  WARMUP_REPETITIONS,
} from "../config.js";
import { BenchmarkScenario } from "../domain/BenchmarkScenario.js";
import { binarySearchIteratif } from "../algorithms/BinarySearchIterative.js";
import { binarySearchRekursif } from "../algorithms/BinarySearchRecursive.js";

export class BenchmarkService {
  async run(
    sortedRecords,
    maxSize,
    repetitions,
    scenario = DEFAULT_BENCHMARK_SCENARIO,
  ) {
    if (!Array.isArray(sortedRecords) || sortedRecords.length === 0) {
      throw new Error("Dataset belum tersedia.");
    }

    const availableMax = Math.min(maxSize, sortedRecords.length);
    const sizes = [...BENCHMARK_SIZES.filter((size) => size <= availableMax), availableMax]
      .filter((size, index, values) => values.indexOf(size) === index)
      .sort((a, b) => a - b);

    const rows = [];
    for (const size of sizes) {
      const sample = sortedRecords.slice(0, size);
      const target = BenchmarkScenario.resolveTarget(sample, scenario);

      this.#executeBoth(sample, target, WARMUP_REPETITIONS);

      const iterativeSamples = [];
      const recursiveSamples = [];

      for (let sampleIndex = 0; sampleIndex < BENCHMARK_SAMPLES; sampleIndex += 1) {
        if (sampleIndex % 2 === 0) {
          iterativeSamples.push(this.#measure(
            binarySearchIteratif, sample, target, repetitions
          ));
          recursiveSamples.push(this.#measure(
            binarySearchRekursif, sample, target, repetitions
          ));
        } else {
          recursiveSamples.push(this.#measure(
            binarySearchRekursif, sample, target, repetitions
          ));
          iterativeSamples.push(this.#measure(
            binarySearchIteratif, sample, target, repetitions
          ));
        }

        await new Promise((resolve) => requestAnimationFrame(() => resolve()));
      }

      rows.push({
        size,
        iterativeUs: this.#median(iterativeSamples),
        recursiveUs: this.#median(recursiveSamples),
        repetitions,
        samples: BENCHMARK_SAMPLES,
        scenario,
      });
    }
    return rows;
  }

  #executeBoth(records, target, count) {
    for (let i = 0; i < count; i += 1) {
      binarySearchIteratif(records, target);
      binarySearchRekursif(records, target);
    }
  }

  #measure(searchFunction, records, target, repetitions) {
    const start = performance.now();
    for (let i = 0; i < repetitions; i += 1) {
      searchFunction(records, target);
    }
    const elapsedMs = performance.now() - start;
    return (elapsedMs * 1000) / repetitions;
  }

  #median(values) {
    const sorted = [...values].sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 0
      ? (sorted[middle - 1] + sorted[middle]) / 2
      : sorted[middle];
  }
}