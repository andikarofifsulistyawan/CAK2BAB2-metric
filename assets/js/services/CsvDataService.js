import { REQUIRED_COLUMNS } from "../config.js";
import { StudentRecord } from "../domain/StudentRecord.js";

export class CsvDataService {
  parseFile(file) {
    if (!window.Papa) {
      return Promise.reject(new Error("PapaParse belum berhasil dimuat. Periksa koneksi internet/CDN"));
    }

    return new Promise((resolve, reject) => {
      window.Papa.parse(file, {
        header: true,
        skipEmptyLines: "greedy",
        transformHeader: (header) => header.trim().toLowerCase(),
        complete: (results) => {
          try {
            resolve(this.#toRecords(results.data));
          } catch (error) {
            reject(error);
          }
        },
        error: (error) => reject(new Error(`Gagal membaca CSV: ${error.message}`)),
      });
    });
  }

  async loadFromUrl(url) {
    if (!window.Papa) {
      throw new Error("PapaParse belum berhasil dimuat.");
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`CSV tidak ditemukan (${response.status}). Letakkan file pada ${url}`);
    }

    const csvText = await response.text();
    const parsed = window.Papa.parse(csvText, {
      header: true,
      skipEmptyLines: "greedy",
      transformHeader: (header) => header.trim().toLowerCase(),
    });

    return this.#toRecords(parsed.data);
  }

  #toRecords(rows) {
    if (!Array.isArray(rows) || rows.length === 0) {
      throw new Error("CSV kosong atau tidak memiliki baris data");
    }

    const headers = Object.keys(rows[0] ?? {});
    const missing = Object.values(REQUIRED_COLUMNS).filter((column) => !headers.includes(column));
    if (missing.length > 0) {
      throw new Error(`Kolom wajib tidak ditemukan: ${missing.join(", ")}. Gunakan dataset Students Performance in Exams dari Kaggle`);
    }

    const records = [];
    rows.forEach((row, index) => {
      const scoreValues = Object.values(REQUIRED_COLUMNS).map((column) => row[column]);
      if (scoreValues.every((value) => value === undefined || String(value).trim() === "")) {
        return;
      }
      records.push(new StudentRecord(row, index));
    });

    if (records.length === 0) {
      throw new Error("Tidak ada baris dengan skor matematika, membaca, dan menulis yang valid");
    }
    
    return records;
  }
}