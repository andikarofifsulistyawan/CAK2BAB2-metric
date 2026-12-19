export class CsvExportService {
  export(rows) {
    if (!rows?.length) {
      throw new Error("Belum ada hasil benchmark untuk diekspor.");
    }

    const header = ["scenario", "input_size", "iterative_microseconds", "recursive_microseconds", "recursive_to_iterative_ratio"];
    const lines = rows.map((row) => [
      row.scenario,
      row.size,
      row.iterativeUs.toFixed(8),
      row.recursiveUs.toFixed(8),
      row.iterativeUs > 0 ? (row.recursiveUs / row.iterativeUs).toFixed(4) : "",
    ].join(","));

    const blob = new Blob([[header.join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sigma-binary-search-benchmark.csv";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
}