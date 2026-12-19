export class StudentRecord {
  constructor(raw, sourceIndex) {
    const math = Number(raw["math score"]);
    const reading = Number(raw["reading score"]);
    const writing = Number(raw["writing score"]);

    if (![math, reading, writing].every(Number.isFinite)) {
      throw new TypeError(`Skor tidak valid pada baris data ke-${sourceIndex + 1}`);
    }

    this.sourceIndex = sourceIndex;
    this.gender = String(raw.gender ?? "Unknown");
    this.raceEthnicity = String(raw["race/ethnicity"] ?? "Unknown");
    this.parentalEducation = String(raw["parental level of education"] ?? "Unknown");
    this.lunch = String(raw.lunch ?? "Unknown");
    this.testPreparation = String(raw["test preparation course"] ?? "Unknown");
    this.mathScore = math;
    this.readingScore = reading;
    this.writingScore = writing;
    this.finalScore = Number(((math + reading + writing) / 3).toFixed(3));
  }
}