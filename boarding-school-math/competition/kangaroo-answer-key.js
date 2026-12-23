(function () {
  "use strict";
  const pdfBase = new URL("../vendor/pdfjs/", document.currentScript.src);
  const sources = Object.freeze({
    2019: "41bb45c6b5e16d5ec94eef5625f7bbe746c2ba0ec1256ad4793e50f619099904",
    2020: "aeb9e4ea278bf07b0c2e00575bde78fd558933926678a55c9fb8498a2094706c",
    2021: "4c45e2edc4c8789b00ea667e36e7e0ccff8e0f298d9f19a8cb176dcb0d602680",
    2022: "e1dd10d03235935013cacce5c2349329474a41b18c591b85bf78231b3e4b5fa5",
    2023: "24cdf6dec7debc550ce398fddcfe6ca4702261725ef5be94774bed9decdc0a0b",
    2024: "e12526249ce16b862e2e872cbe6ac50ed48a0ad51b9512a44f9f9605b78c1586",
    2025: "c07ff5cec0f6a88ef2f40172fb1210e442e6f6930f92f568c7a9c28f8be21caf",
    2026: "25123ae0b48f15178663944a3016e06ee620948ae67a44412d284a9e6f664357"
  });
  function sourceFor(year) {
    return Object.hasOwn(sources, year) ? `https://mathkangaroo.org/mks/wp-content/uploads/2026/04/${year}.pdf` : null;
  }
  const us2025Papers = Object.freeze([
    Object.freeze({ band: 3, form: "3-4", paperUrl: "https://mathkangaroo.org/mks/wp-content/uploads/2026/11/2025Grades34printCorr012725.pdf", answers: Object.freeze(Array.from("AEEEABAEECBBBDCEDBDDBCAC")) }),
    Object.freeze({ band: 5, form: "5-6", paperUrl: "https://mathkangaroo.org/mks/wp-content/uploads/2026/11/2025Grades56corrected031725-1.pdf", answers: Object.freeze(Array.from("BBEBBCABCBBDADDCCEBAEBEDCACDDD")) }),
    Object.freeze({ band: 7, form: "7-8", paperUrl: "https://mathkangaroo.org/mks/wp-content/uploads/2026/11/2025Grades78print.pdf", answers: Object.freeze(Array.from("CEEBAECBBACADBDCBDABADECCDAACD")) }),
    Object.freeze({ band: 9, form: "9-10", paperUrl: "https://mathkangaroo.org/mks/wp-content/uploads/2026/11/2025Grades910printCorr012725.pdf", answers: Object.freeze(Array.from("DBEBDCBDABCECCDBADEDCEDBCDDCBE")) }),
    Object.freeze({ band: 11, form: "11-12", paperUrl: "https://mathkangaroo.org/mks/wp-content/uploads/2026/11/2025Grades1112printCorr012725.pdf", answers: Object.freeze(Array.from("BADDCABCDEBECAEBACDEDDBCDBCBDA")) })
  ]);
  function answersForPaper(paper, band) {
    if (!paper || paper.year !== 2025) return null;
    return us2025Papers.find(entry => entry.band === band && entry.form === paper.form && entry.paperUrl === paper.paperUrl)?.answers ?? null;
  }
  function decode(items, year) {
    const lines = [];
    for (const item of items.filter(entry => entry.str?.trim()).sort((left, right) => right.transform[5] - left.transform[5])) {
      const [, , , , x, y] = item.transform;
      let line = lines.find(entry => Math.abs(entry.y - y) < 2);
      if (!line) {
        line = { y, items: [] };
        lines.push(line);
      }
      line.items.push({ x, text: item.str });
    }
    const rows = lines
      .sort((left, right) => right.y - left.y)
      .map(line => {
        const cells = line.items.sort((left, right) => left.x - right.x);
        // The 2023 PDF contains overlaid selectable text in the question number column.
        if (year === 2023 && /^\d{1,2}$/.test(cells[0].text.trim())) {
          return [cells[0], ...cells.filter(cell => cell.x >= 125)].map(item => item.text).join(" ").trim();
        }
        return cells.map(item => item.text).join(" ").trim();
      });
    if (!rows.some(line => line.includes("Answer Key") && line.endsWith(String(year)))) throw Error("invalid-key");
    const answers = rows
      .filter(line => /^\d{1,2}(?:\s+[A-E]){4,6}$/.test(line))
      .map(line => line.split(/\s+/));
    if (answers.length !== 30 || answers.some((row, index) => Number(row[0]) !== index + 1 || row.length !== (index < 24 ? 7 : 5))) {
      throw Error("invalid-key");
    }
    const byBand = {};
    for (const band of [3, 5, 7, 9, 11]) {
      const column = (band + 1) / 2;
      byBand[band] = Object.freeze(answers.slice(0, band === 3 ? 24 : 30).map((row, index) => row[column - (index < 24 ? 0 : 2)]));
    }
    return Object.freeze(byBand);
  }
  async function read(file, year, editionKey) {
    if (!sourceFor(year) || !file || file.size > 2 * 1024 * 1024) throw Error("invalid-key");
    const bytes = await file.arrayBuffer();
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const fingerprint = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
    if (editionKey && fingerprint === editionKey.fingerprint) {
      return Object.freeze({ [editionKey.band]: editionKey.answers });
    }
    if (editionKey && fingerprint === sources[year]) throw Error("wrong-edition");
    if (editionKey || fingerprint !== sources[year]) {
      throw Error(Object.values(sources).includes(fingerprint) ? "wrong-year" : "invalid-key");
    }
    const pdfjs = await import(new URL("pdf.min.mjs", pdfBase).href);
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdf.worker.min.mjs", pdfBase).href;
    const doc = pdfjs.getDocument({ data: bytes, isEvalSupported: false,
      standardFontDataUrl: new URL("standard_fonts/", pdfBase).href });
    try {
      const pdf = await doc.promise;
      if (pdf.numPages !== 1) throw Error("invalid-key");
      const page = await pdf.getPage(1);
      return decode((await page.getTextContent()).items, year);
    } finally {
      await doc.destroy();
    }
  }
  window.GFIELDKangarooAnswerKey = Object.freeze({ read, sourceFor, answersForPaper });
})();
