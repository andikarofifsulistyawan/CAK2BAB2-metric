import { BENCHMARK_SCENARIOS } from "../config.js";

export class ChartView {
  constructor(canvasSelector) {
    this.canvas = document.querySelector(canvasSelector);
    this.chart = null;
  }

  render(rows) {
    if (!window.Chart) {
      throw new Error("Chart.js belum berhasil dimuat. Periksa koneksi internet/CDN.");
    }

    const titleText = `Skenario: ${BENCHMARK_SCENARIOS[rows[0].scenario].label}`;
    const data = {
      labels: rows.map((row) => row.size),
      datasets: [
        {
          label: "Iteratif",
          data: rows.map((row) => row.iterativeUs),
          borderColor: "#818cf8",
          backgroundColor: "rgba(129,140,248,.15)",
          pointBackgroundColor: "#818cf8",
          borderWidth: 2,
          tension: 0.25,
        },
        {
          label: "Rekursif",
          data: rows.map((row) => row.recursiveUs),
          borderColor: "#22d3ee",
          backgroundColor: "rgba(34,211,238,.12)",
          pointBackgroundColor: "#22d3ee",
          borderWidth: 2,
          tension: 0.25,
        },
      ],
    };

    if (this.chart) {
      this.chart.data = data;
      this.chart.options.plugins.title.text = titleText;
      this.chart.update();
      return;
    }

    this.chart = new window.Chart(this.canvas, {
      type: "line",
      data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          title: { display: true, text: titleText, color: "#cbd5e1" },
          legend: { labels: { color: "#cbd5e1", usePointStyle: true } },
          tooltip: { callbacks: { label: (context) => `${context.dataset.label}: ${context.parsed.y.toFixed(6)} µs` } },
        },
        scales: {
          x: {
            title: { display: true, text: "Ukuran input (n)", color: "#94a3b8" },
            ticks: { color: "#94a3b8" },
            grid: { color: "rgba(148,163,184,.10)" },
          },
          y: {
            title: { display: true, text: "Waktu per pencarian (µs)", color: "#94a3b8" },
            ticks: { color: "#94a3b8" },
            grid: { color: "rgba(148,163,184,.10)" },
            beginAtZero: true,
          },
        },
      },
    });
  }
}