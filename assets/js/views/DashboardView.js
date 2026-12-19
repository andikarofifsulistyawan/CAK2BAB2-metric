import { BENCHMARK_SCENARIOS, SEARCH_RESULT_FIELDS } from "../config.js";

export class DashboardView {
  setDatasetStatus(message, type = "neutral") {
    const element = document.querySelector("#dataset-status");
    element.textContent = message;
    element.className = `status-pill status-${type}`;
  }

  setDatasetMessage(message, isError = false) {
    const element = document.querySelector("#dataset-message");
    element.textContent = message;
    element.className = `mt-3 text-sm ${isError ? "text-rose-300" : "text-slate-400"}`;
  }

  renderDatasetSummary(records) {
    const scores = records.map((record) => record.finalScore);
    document.querySelector("#total-records").textContent = records.length.toLocaleString("id-ID");
    document.querySelector("#min-score").textContent = Math.min(...scores).toFixed(2);
    document.querySelector("#max-score").textContent = Math.max(...scores).toFixed(2);
    document.querySelector("#sort-status").textContent = "Terurut";
  }

  renderDatasetTable(records) {
    const body = document.querySelector("#dataset-table-body");
    const caption = document.querySelector("#dataset-table-caption");

    if (!records.length) {
      body.innerHTML = '<tr><td colspan="10" class="py-8 text-center text-slate-500">Dataset belum dimuat.</td></tr>';
      caption.textContent = "Belum ada data.";
      return;
    }

    body.innerHTML = records.map((record, index) => `<tr>
        <td class="font-semibold text-slate-100">${index}</td>
        <td>${this.#escape(record.gender)}</td>
        <td>${this.#escape(record.raceEthnicity)}</td>
        <td>${this.#escape(record.parentalEducation)}</td>
        <td>${this.#escape(record.lunch)}</td>
        <td>${this.#escape(record.testPreparation)}</td>
        <td>${record.mathScore}</td>
        <td>${record.readingScore}</td>
        <td>${record.writingScore}</td>
        <td class="font-semibold text-indigo-200">${record.finalScore.toFixed(3)}</td>
      </tr>`).join("");
    caption.textContent = `Menampilkan seluruh ${records.length.toLocaleString("id-ID")} data. Gulir untuk melihat semuanya.`;
  }

  setDatasetReady(ready) {
    document.querySelector("#search-button").disabled = !ready;
    document.querySelector("#benchmark-button").disabled = !ready;
  }

  renderSearchResult(result, target) {
    const container = document.querySelector("#search-result");
    container.className = `mt-5 rounded-xl border bg-slate-900/70 p-4 ${result.found ? "result-success" : "result-miss"}`;

    if (!result.found) {
      container.innerHTML = `
        <p class="font-semibold text-slate-200">Data tidak ditemukan</p>
        <p class="mt-1 text-sm text-slate-400">Tidak ada nilai akhir ${target.toFixed(3)} pada dataset.</p>`;
      return;
    }

    const record = result.record;
    container.innerHTML = `
      <p class="font-semibold text-emerald-200">Nilai ditemukan</p>
      <div class="mt-3 grid grid-cols-2 gap-3 text-sm">
        <p><span class="text-slate-500">Indeks hasil</span><br><strong>${result.index}</strong></p>
        ${SEARCH_RESULT_FIELDS.map((field) => this.#renderSearchField(field, record)).join("")}
      </div>`;
  }

  renderBenchmarkTable(rows) {
    const body = document.querySelector("#benchmark-table-body");
    const scenario = BENCHMARK_SCENARIOS[rows[0]?.scenario];
    document.querySelector("#benchmark-table-scenario").textContent = scenario
      ? `Skenario: ${scenario.label}, ${scenario.description}.`
      : "";
    body.innerHTML = rows.map((row) => {
      const ratio = row.iterativeUs > 0
        ? (row.recursiveUs / row.iterativeUs).toFixed(2)
        : "—";
      return `<tr>
        <td class="font-semibold text-slate-100">${row.size.toLocaleString("id-ID")}</td>
        <td>${row.iterativeUs.toFixed(6)}</td>
        <td>${row.recursiveUs.toFixed(6)}</td>
        <td>${ratio}</td>
      </tr>`;
    }).join("");
  }

  setBenchmarkMessage(message, isError = false) {
    const element = document.querySelector("#benchmark-message");
    element.textContent = message;
    element.className = `mt-4 text-sm ${isError ? "text-rose-300" : "text-slate-400"}`;
  }

  setBenchmarkBusy(isBusy) {
    const button = document.querySelector("#benchmark-button");
    button.disabled = isBusy || !this.#hasDataset();
    button.innerHTML = isBusy
      ? '<i data-lucide="loader-circle" class="mr-2 h-4 w-4 animate-spin"></i> Mengukur...'
      : '<i data-lucide="activity" class="mr-2 h-4 w-4"></i> Jalankan benchmark';
    this.refreshIcons();
  }

  enableExport(enabled) {
    document.querySelector("#export-button").disabled = !enabled;
  }

  refreshIcons() {
    if (window.lucide?.createIcons) {
      window.lucide.createIcons();
    }
  }

  #renderSearchField(field, record) {
    const value = record[field.key];
    const text = field.decimals === undefined ? this.#escape(value) : value.toFixed(field.decimals);
    const content = field.emphasized ? `<strong>${text}</strong>` : text;
    return `<p><span class="text-slate-500">${field.label}</span><br>${content}</p>`;
  }

  #hasDataset() {
    return document.querySelector("#total-records").textContent !== "—";
  }

  #escape(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[character]);
  }
}