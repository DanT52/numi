import { escapeHTML as esc } from "./math.js";

export function decimalExample(visual) {
  if (!visual) return "";
  if (visual.kind === "shift") {
    return `<figure class="decimal-visual"><figcaption>${esc(visual.label)}</figcaption><table class="decimal-shift"><thead><tr><th scope="col">Number</th><th scope="col">Before</th><th scope="col">After</th></tr></thead><tbody>${visual.rows.map(([label, before, after]) => `<tr><th scope="row">${esc(label)}</th><td>${esc(before)}</td><td>${esc(after)}</td></tr>`).join("")}</tbody></table></figure>`;
  }
  const division = visual.kind === "division";
  const rows = division ? visual.rows.filter(([, , note]) => note !== "Quotient" && note !== "Dividend") : visual.rows;
  const divisionSetup = division ? `<div class="decimal-long-division" role="img" aria-label="${esc(visual.dividend)} divided by ${esc(visual.divisor)} equals ${esc(visual.quotient)}"><span class="decimal-quotient">${esc(visual.quotient)}</span><span class="decimal-long-divisor">${esc(visual.divisor)}</span><span class="decimal-dividend">${esc(visual.dividend)}</span></div>` : "";
  return `<figure class="decimal-visual"><figcaption>${esc(visual.label)}</figcaption>${divisionSetup}<table class="decimal-columns"><tbody>${rows.map(([op, number, note], index) => `<tr class="${index === rows.length - 1 ? "decimal-total" : ""}"><td>${esc(op)}</td><td>${esc(number)}</td>${note ? `<td class="decimal-row-note">${esc(note)}</td>` : ""}</tr>`).join("")}</tbody></table></figure>`;
}
