import { describe, expect, it } from "vitest";
import { PRIORITY_THRESHOLDS, priorityCategory } from "@/lib/decision-engine";

// Threshold awal pada proposal: >= 0,70 Tinggi; 0,50–0,69 Sedang; 0,35–0,49 Rendah; < 0,35 Tidak Prioritas Utama.
describe("kategori prioritas dari koefisien kedekatan C", () => {
  it("memetakan C ke empat kategori sesuai threshold proposal", () => {
    expect(priorityCategory(0.8828).label).toBe("Prioritas Tinggi");
    expect(priorityCategory(0.6).label).toBe("Prioritas Sedang");
    expect(priorityCategory(0.4).label).toBe("Prioritas Rendah");
    expect(priorityCategory(0.2368).label).toBe("Tidak Prioritas Utama");
  });

  it("batas bawah inklusif dan tidak ada celah antarkelas", () => {
    expect(priorityCategory(0.7).code).toBe("TINGGI");
    expect(priorityCategory(0.5).code).toBe("SEDANG");
    expect(priorityCategory(0.35).code).toBe("RENDAH");
    // Nilai di antara rentang dua desimal pada proposal (mis. 0,695 atau 0,495) tetap punya kategori.
    expect(priorityCategory(0.695).code).toBe("SEDANG");
    expect(priorityCategory(0.495).code).toBe("RENDAH");
    expect(priorityCategory(0.3499).code).toBe("BUKAN_UTAMA");
    expect(priorityCategory(0).code).toBe("BUKAN_UTAMA");
    expect(priorityCategory(1).code).toBe("TINGGI");
  });

  it("nilai tidak sah tidak pernah menjadi prioritas tinggi", () => {
    expect(priorityCategory(Number.NaN).code).toBe("BUKAN_UTAMA");
    expect(priorityCategory(Number.POSITIVE_INFINITY).code).toBe("BUKAN_UTAMA");
  });

  it("threshold tersusun menurun dan menutup seluruh rentang", () => {
    const mins = PRIORITY_THRESHOLDS.map((item) => item.min);
    expect([...mins].sort((a, b) => b - a)).toEqual(mins);
    expect(mins[mins.length - 1]).toBe(-Infinity);
  });
});
