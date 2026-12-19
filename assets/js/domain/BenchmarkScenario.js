import { BENCHMARK_SCENARIOS } from "../config.js";

const TARGET_RESOLVERS = Object.freeze({
  best: (sample) => sample[Math.floor((sample.length - 1) / 2)].finalScore,
  worst: (sample) => sample[sample.length - 1].finalScore + 1,
});

export class BenchmarkScenario {
  static isValid(scenario) {
    return Object.hasOwn(BENCHMARK_SCENARIOS, scenario);
  }

  static resolveTarget(sample, scenario) {
    if (!BenchmarkScenario.isValid(scenario)) {
      throw new Error("Skenario benchmark tidak valid.");
    }
    return TARGET_RESOLVERS[scenario](sample);
  }
}
