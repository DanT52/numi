// A small arithmetic parser. No eval, Function constructor, or executable input.
export function parse(input, { variables = false } = {}) {
  let source = String(input)
    .trim()
    .replaceAll("−", "-")
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
    .replaceAll("²", "^2")
    .replaceAll("³", "^3");
  let tokens =
    source.match(/\d+\s+\d+\s*\/\s*\d+|\d*\.\d+|\d+\.?\d*|[a-z]|[()+\-*/^%]/g) || [];
  if (
    !source ||
    source.replace(/\s+/g, "") !== tokens.join("").replace(/\s+/g, "") ||
    tokens.length > 150
  )
    throw Error("Use numbers, fractions, parentheses, and arithmetic symbols.");
  if (variables) tokens = tokens.flatMap((token, index) => {
    const next = tokens[index + 1];
    const endsValue = /^(?:[a-z]|\)|\d.*|\.\d+)$/.test(token);
    return endsValue && next && /^[a-z(]$/.test(next) ? [token, "*"] : [token];
  });
  let at = 0;
  function expression(min = 0) {
    let token = tokens[at++],
      node;
    if (token === "+" || token === "-")
      node = { op: "unary" + token, right: expression(25) };
    else if (token === "(") {
      node = { op: "group", right: expression() };
      if (tokens[at++] !== ")") throw Error("Check your parentheses.");
    } else if (variables && /^[a-z]$/.test(token || "")) {
      node = { op: "variable", name: token };
    } else if (token !== undefined && /^(\d|\.)/.test(token)) {
      const mixed = token.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
      if (mixed) {
        if (Number(mixed[3]) === 0)
          throw Error("Division by zero is undefined.");
        node = {
          op: "mixed",
          whole: mixed[1],
          numerator: mixed[2],
          denominator: mixed[3],
        };
      } else node = { op: "number", value: Number(token), raw: token };
    } else throw Error("Enter a complete expression.");
    while (at < tokens.length) {
      const op = tokens[at],
        precedence = { "+": 10, "-": 10, "*": 20, "/": 20, "^": 30, "%": 40 }[
          op
        ];
      if (precedence === undefined || precedence < min) break;
      at++;
      if (op === "%") node = { op: "%", left: node };
      else
        node = {
          op,
          left: node,
          right: expression(op === "^" ? precedence : precedence + 1),
        };
    }
    return node;
  }
  const tree = expression();
  if (at !== tokens.length)
    throw Error("Check the expression between your numbers.");
  return tree;
}
export function calculate(input, variables = {}) {
  const visit = (n) => {
    if (n.op === "variable") {
      const value = variables[n.name];
      if (!Object.hasOwn(variables, n.name) || !Number.isFinite(value)) throw Error("Give each variable a value.");
      return value;
    }
    if (n.op === "number") return n.value;
    if (n.op === "mixed")
      return Number(n.whole) + Number(n.numerator) / Number(n.denominator);
    if (n.op === "group" || n.op === "unary+") return visit(n.right);
    if (n.op === "unary-") return -visit(n.right);
    if (n.op === "%") return visit(n.left) / 100;
    const a = visit(n.left),
      b = visit(n.right);
    if (n.op === "/" && b === 0) throw Error("Division by zero is undefined.");
    return {
      "+": () => a + b,
      "-": () => a - b,
      "*": () => a * b,
      "/": () => a / b,
      "^": () => a ** b,
    }[n.op]();
  };
  const result = visit(parse(input, { variables: Object.keys(variables).length > 0 }));
  if (!Number.isFinite(result))
    throw Error("That result is outside the calculator’s range.");
  return result;
}
export const pretty = (n) =>
  Object.is(n, -0)
    ? "0"
    : (Number.isInteger(n)
        ? n.toString()
        : Number(n.toPrecision(15)).toString()
      ).replace("-", "−");
export function escapeHTML(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
export function math(input, { inlineDivision = false, algebra = /[a-z]/i.test(String(input)) } = {}) {
  const render = (n) => {
    if (n.op === "variable") return `<mi>${escapeHTML(n.name)}</mi>`;
    if (n.op === "number") return `<mn>${escapeHTML(n.raw)}</mn>`;
    if (n.op === "mixed")
      return `<mrow><mn>${n.whole}</mn><mspace width="0.15em"/><mfrac><mn>${n.numerator}</mn><mn>${n.denominator}</mn></mfrac></mrow>`;
    if (n.op === "group")
      return `<mrow><mo>(</mo>${render(n.right)}<mo>)</mo></mrow>`;
    if (n.op.startsWith("unary"))
      return `<mrow><mo>${n.op === "unary-" ? "−" : "+"}</mo>${render(n.right)}</mrow>`;
    if (n.op === "/")
      return inlineDivision
        ? `<mrow>${render(n.left)}<mo>÷</mo>${render(n.right)}</mrow>`
        : `<mfrac>${render(n.left)}${render(n.right)}</mfrac>`;
    if (n.op === "^") return `<msup>${render(n.left)}${render(n.right)}</msup>`;
    if (n.op === "%") return `<mrow>${render(n.left)}<mo>%</mo></mrow>`;
    if (n.op === "*" && algebra) {
      const adjacent = n.right.op === "variable" || n.right.op === "group";
      return `<mrow>${render(n.left)}${adjacent ? "<mo>&#x2062;</mo>" : "<mo>·</mo>"}${render(n.right)}</mrow>`;
    }
    return `<mrow>${render(n.left)}<mo>${{ "+": "+", "-": "−", "*": "×" }[n.op]}</mo>${render(n.right)}</mrow>`;
  };
  try {
    const sides = String(input).split("=");
    if (sides.length > 2) throw Error("Use one equals sign.");
    const body = sides.map((side) => render(parse(side, { variables: true }))).join("<mo>=</mo>");
    return `<math xmlns="http://www.w3.org/1998/Math/MathML" aria-label="${escapeHTML(input)}"><mrow>${body}</mrow></math>`;
  } catch {
    return `<span class="math-text">${escapeHTML(input)}</span>`;
  }
}
export function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}
export function isPrimeProduct(input) {
  try {
    const valid = (n) =>
      n.op === "number"
        ? isPrime(n.value)
        : n.op === "group"
          ? valid(n.right)
          : n.op === "*"
            ? valid(n.left) && valid(n.right)
            : n.op === "^" &&
              n.left.op === "number" &&
              isPrime(n.left.value) &&
              n.right.op === "number" &&
              Number.isInteger(n.right.value) &&
              n.right.value > 0;
    return valid(parse(input));
  } catch {
    return false;
  }
}
export function linearTerms(input) {
  const visit = (node) => {
    if (node.op === "number") return { constant: node.value };
    if (node.op === "variable") return { [node.name]: 1 };
    if (node.op === "group" || node.op === "unary+") return visit(node.right);
    if (node.op === "unary-") return Object.fromEntries(Object.entries(visit(node.right)).map(([key, value]) => [key, -value]));
    const left = visit(node.left), right = visit(node.right);
    if (node.op === "+" || node.op === "-") {
      const result = { ...left };
      for (const [key, value] of Object.entries(right)) result[key] = (result[key] || 0) + (node.op === "+" ? value : -value);
      return result;
    }
    const isConstant = (terms) => Object.keys(terms).every((key) => key === "constant" || terms[key] === 0);
    if (node.op === "*" && (isConstant(left) || isConstant(right))) {
      const terms = isConstant(left) ? right : left;
      const factor = (isConstant(left) ? left : right).constant || 0;
      return Object.fromEntries(Object.entries(terms).map(([key, value]) => [key, value * factor]));
    }
    throw Error("Use a sum of combined terms, such as 5x + 3.");
  };
  return visit(parse(input, { variables: true }));
}
export function checkAnswer(input, problem) {
  try {
    if (problem.type === "algebra") {
      const compact = String(input).replaceAll("−", "-").replace(/\s+/g, "");
      const terms = compact.match(/[+-]?(?:\d+(?:\.\d+)?\*?[xy]|[xy]|\d+(?:\.\d+)?)/g) || [];
      if (terms.join("") !== compact || !terms.length) throw Error("Combine like terms and expand parentheses. Write an expression such as 5x + 3.");
      const labels = terms.map((term) => term.match(/[xy]/)?.[0] || "constant");
      if (new Set(labels).size !== labels.length) throw Error("Combine each group of like terms into one term.");
      const actual = linearTerms(compact), expected = linearTerms(problem.answer);
      const keys = new Set([...Object.keys(actual), ...Object.keys(expected)]);
      const correct = [...keys].every((key) => Math.abs((actual[key] || 0) - (expected[key] || 0)) < 1e-8);
      return { correct, message: correct ? "That’s it! You’ve got this." : "Check the coefficients, constants, and signs." };
    }
    if (
      problem.type === "mixed" &&
      !/^\s*\d+\s+\d+\s*\/\s*[1-9]\d*\s*$/.test(input)
    )
      return {
        correct: false,
        message: "Write a mixed number, such as 1 3/4.",
      };
    if (problem.type === "simplified") {
      const match = String(input)
        .trim()
        .match(/^(-?\d+)(?:\s*\/\s*([1-9]\d*))?$/);
      if (!match)
        return {
          correct: false,
          message:
            "Write the simplest fraction using whole numbers, such as 3/4.",
        };
      const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
      if (gcd(Number(match[1]), Number(match[2] || 1)) !== 1)
        return {
          correct: false,
          message:
            "Reduce this fraction further by dividing both parts by a common factor.",
        };
    }
    if (!String(input).trim())
      return {
        correct: false,
        message: "Enter an answer first. Take your time.",
      };
    if (problem.type === "prime" && !isPrimeProduct(input))
      return {
        correct: false,
        message:
          "Write a product of prime numbers, such as 2^3 * 3. Each factor should be prime.",
      };
    if (problem.type === "fraction" && !/\//.test(input))
      return {
        correct: false,
        message:
          "Write your answer as a fraction, like 3/4. Mixed numbers such as 1 1/2 work too.",
      };
    if (problem.type === "decimal" && /[/%]/.test(input))
      return {
        correct: false,
        message: "Write this answer as a decimal, like 0.75.",
      };
    const value = calculate(input),
      expected = calculate(problem.answer);
    // A percent question accepts either 75 or 75%, both meaning 75 percent.
    const normalized =
      problem.type === "percent" && String(input).trim().endsWith("%")
        ? value * 100
        : value;
    return Math.abs(normalized - expected) < 1e-8
      ? { correct: true, message: "That’s it! You’ve got this." }
      : {
          correct: false,
          message:
            "Not quite yet. Try the hint, or explore it in the visual lab.",
        };
  } catch (e) {
    return { correct: false, message: e.message };
  }
}
