import { math, escapeHTML as esc } from "./math.js";

export function substitute(expression, values) {
  return expression.replace(/[a-z]/g, (name) => `(${values[name]})`);
}

export function algebraSliders(problem, key, saved = {}) {
  const values = Object.fromEntries(Object.entries(problem.variables).map(([name, target]) => [name, Number.isInteger(saved[name]) && Math.abs(saved[name]) <= 6 ? saved[name] : target]));
  return `<section class="algebra-interactive" aria-label="Explore substitution">
    <p>Your answer should use ${Object.entries(problem.variables).map(([name, value]) => `${name} = ${value}`).join(" and ")}. Move the sliders to explore other values.</p>
    ${Object.entries(values).map(([name, value]) => `<label class="algebra-slider"><span>${name} <output data-variable-output="${name}">${value}</output></span><input type="range" min="-6" max="6" step="1" value="${value}" data-algebra-key="${esc(key)}" data-variable="${name}" aria-label="Explore values of ${name}"></label>`).join("")}
    <div class="algebra-substitution" aria-label="Substituted expression">${math(substitute(problem.expr, values), { algebra: true })}</div>
    <button type="button" class="text-button" data-action="reset-algebra-values">Use the question’s values</button>
  </section>`;
}

export function algebraVisual(visual) {
  if (!visual) return "";
  if (visual.kind === "balance") return `<figure class="algebra-visual"><figcaption>Keep both sides equal</figcaption><div class="algebra-balance" role="img" aria-label="${esc(visual.left)} balances ${esc(visual.right)}"><div>${math(visual.left)}</div><span>=</span><div>${math(visual.right)}</div></div><div class="algebra-balance-base" aria-hidden="true"></div></figure>`;
  return `<figure class="algebra-visual"><figcaption>${esc(visual.label)}</figcaption><div class="algebra-tile-groups">${visual.groups.map((group) => `<div class="algebra-tile-group">${Object.entries(group).map(([kind, count]) => Array.from({ length: Math.abs(count) }, () => `<span class="algebra-tile ${kind === "unit" ? "unit" : "variable"} ${count < 0 ? "negative" : ""}">${count < 0 ? "−" : "+"}${kind === "unit" ? "1" : esc(kind)}</span>`).join("")).join("")}</div>`).join("")}</div></figure>`;
}
