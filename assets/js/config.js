export const CSV_DEFAULT_PATH = "./assets/data/StudentsPerformance.csv";

export const REQUIRED_COLUMNS = Object.freeze({
  math: "math score",
  reading: "reading score",
  writing: "writing score",
});

export const BENCHMARK_SIZES = Object.freeze([10, 50, 100, 250, 500, 750, 1000]);
export const WARMUP_REPETITIONS = 30;
export const BENCHMARK_SAMPLES = 5;

export const BENCHMARK_SCENARIOS = Object.freeze({
  best: Object.freeze({
    label: "Best case",
    description: "target berada tepat di elemen tengah sehingga ditemukan pada perbandingan pertama",
  }),
  worst: Object.freeze({
    label: "Worst case",
    description: "target tidak ditemukan karena lebih besar dari nilai maksimum sehingga pencarian berjalan hingga interval habis",
  }),
});
export const DEFAULT_BENCHMARK_SCENARIO = "worst";

export const SEARCH_RESULT_FIELDS = Object.freeze([
  { label: "Gender", key: "gender" },
  { label: "Ras/Etnis", key: "raceEthnicity" },
  { label: "Pendidikan orang tua", key: "parentalEducation" },
  { label: "Makan siang", key: "lunch" },
  { label: "Kursus persiapan", key: "testPreparation" },
  { label: "Math", key: "mathScore" },
  { label: "Reading", key: "readingScore" },
  { label: "Writing", key: "writingScore" },
  { label: "Nilai akhir", key: "finalScore", decimals: 3, emphasized: true },
]);