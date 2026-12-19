import { BENCHMARK_SCENARIOS, CSV_DEFAULT_PATH } from "./config.js";

import { CsvDataService } from "./services/CsvDataService.js";
import { SearchService } from "./services/SearchService.js";
import { BenchmarkService } from "./services/BenchmarkService.js";
import { CsvExportService } from "./services/CsvExportService.js";

import { BenchmarkScenario } from "./domain/BenchmarkScenario.js";

import { DashboardView } from "./views/DashboardView.js";
import { ChartView } from "./views/ChartView.js";

class SigmaBinarySearchApp {
  constructor() {
    this.csvDataService = new CsvDataService();
    this.searchService = new SearchService();
    this.benchmarkService = new BenchmarkService();
    this.csvExportService = new CsvExportService();
    
    this.view = new DashboardView();
    this.chartView = new ChartView("#benchmark-chart");

    this.records = [];
    this.sortedRecords = [];
    this.benchmarkRows = [];

    this.#bindEvents();
    this.view.refreshIcons();

    this.#loadDefaultDataset({ auto: true });
  }

  #bindEvents() {
    document.querySelector("#load-default-button").addEventListener("click", () => {
      this.#loadDefaultDataset();
    });

    document.querySelector("#search-form").addEventListener("submit", (event) => {
      event.preventDefault();
      this.#handleSearch();
    });

    document.querySelector("#benchmark-form").addEventListener("submit", (event) => {
      event.preventDefault();
      this.#handleBenchmark();
    });

    document.querySelector("#export-button").addEventListener("click", () => {
      try {
        this.csvExportService.export(this.benchmarkRows);
      } catch (error) {
        this.view.setBenchmarkMessage(error.message, true);
      }
    });
  }

  async #loadDefaultDataset({ auto = false } = {}) {
    this.view.setDatasetStatus("Memuat dataset...", "neutral");
    this.view.setDatasetReady(false);

    try {
      if (auto) {
        await this.#waitForPapaParse();
      }
      this.records = await this.csvDataService.loadFromUrl(CSV_DEFAULT_PATH);
      this.#prepareDataset();
      this.view.setDatasetMessage(
        `Dataset bawaan dimuat otomatis (${this.records.length} record valid).`
      );
    } catch (error) {
      this.#handleDatasetError(error);
      if (auto) {
        this.view.setDatasetMessage(
          `Dataset bawaan tidak dapat dimuat otomatis: ${error.message} Jalankan aplikasi lewat local server atau GitHub Pages (bukan file://)`,
          true
        );
      }
    }
  }

  async #waitForPapaParse(timeoutMs = 5000) {
    const start = performance.now();
    while (!window.Papa && performance.now() - start < timeoutMs) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  }

  #prepareDataset() {
    this.sortedRecords = [...this.records].sort((a, b) => a.finalScore - b.finalScore);
    this.view.renderDatasetSummary(this.sortedRecords);
    this.view.renderDatasetTable(this.sortedRecords);
    this.view.setDatasetStatus("Dataset siap", "success");
    this.view.setDatasetReady(true);
    this.view.setBenchmarkMessage("Dataset siap. Tentukan ukuran input dan jalankan benchmark.");
    this.benchmarkRows = [];
    this.view.enableExport(false);
    document.querySelector("#benchmark-table-body").innerHTML =
      '<tr><td colspan="4" class="py-8 text-center text-slate-500">Jalankan benchmark untuk melihat hasil.</td></tr>';
  }

  #handleDatasetError(error) {
    this.records = [];
    this.sortedRecords = [];
    this.view.renderDatasetTable([]);
    this.view.setDatasetStatus("Gagal memuat", "error");
    this.view.setDatasetMessage(error.message, true);
    this.view.setDatasetReady(false);
  }

  #handleSearch() {
    if (!this.sortedRecords.length) {
      return;
    }

    const target = Number(document.querySelector("#target-score").value);
    if (!Number.isFinite(target) || target < 0 || target > 100) {
      this.view.setBenchmarkMessage("Masukkan nilai akhir antara 0 dan 100.", true);
      return;
    }

    const algorithm = document.querySelector("#algorithm-select").value;
    const result = this.searchService.search(this.sortedRecords, target, algorithm);
    this.view.renderSearchResult(result, target);
  }

  async #handleBenchmark() {
    if (!this.sortedRecords.length) {
      return;
    }

    const maxSize = Number(document.querySelector("#benchmark-size").value);
    const repetitions = Number(document.querySelector("#benchmark-repetitions").value);
    const scenario = document.querySelector("#benchmark-scenario").value;
    if (
      !Number.isInteger(maxSize)
      || !Number.isInteger(repetitions)
      || repetitions < 1
      || !BenchmarkScenario.isValid(scenario)
    ) {
      this.view.setBenchmarkMessage("Konfigurasi benchmark tidak valid.", true);
      return;
    }

    this.view.setBenchmarkBusy(true);
    this.view.setBenchmarkMessage("Benchmark sedang berjalan. Jangan tutup halaman...");
    this.view.enableExport(false);

    try {
      this.benchmarkRows = await this.benchmarkService.run(
        this.sortedRecords,
        maxSize,
        repetitions,
        scenario,
      );
      this.view.renderBenchmarkTable(this.benchmarkRows);
      this.chartView.render(this.benchmarkRows);
      this.view.setBenchmarkMessage(
        `Selesai (${BENCHMARK_SCENARIOS[scenario].label}): ${this.benchmarkRows.length} ukuran input, ${repetitions} pengulangan per sampel, ${this.benchmarkRows[0]?.samples ?? 0} sampel.`
      );
      this.view.enableExport(true);
    } catch (error) {
      this.view.setBenchmarkMessage(error.message, true);
    } finally {
      this.view.setBenchmarkBusy(false);
    }
  }
}

new SigmaBinarySearchApp();