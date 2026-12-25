import test from "node:test";
import assert from "node:assert/strict";
import { calculate, checkAnswer, isPrimeProduct, math, linearTerms } from "../dist/math.js";
import { lessons, topics } from "../dist/lessons.js";
test("PEMDAS, signed powers, associativity, and percentages", () => {
  for (const [expr, result] of [
    ["-3^2", -9],
    ["(-3)^2", 9],
    ["18/3*2", 12],
    ["20-6+2", 16],
    ["2^3^2", 512],
    ["-2^-2", -0.25],
    ["(-2)^3+12/(-4)", -11],
    ["35%", 0.35],
    ["24/(-2*(1+2))-(-5)", 1],
  ])
    assert.equal(calculate(expr), result, expr);
});
test("fractions, decimals, and signed mixed numbers", () => {
  for (const [expr, result] of [
    ["1 1/2", 1.5],
    ["-1 1/2", -1.5],
    ["1 1/2+2 1/4", 3.75],
    ["3 1/3-1 5/6", 1.5],
    ["2 1/4 / (1 1/2)", 1.5],
    [".5+.25", 0.75],
  ])
    assert.ok(Math.abs(calculate(expr) - result) < 1e-10, expr);
});
test("reject unsafe or invalid expressions and zero division", () => {
  for (const expr of [
    "alert(1)",
    "process.exit()",
    "1/0",
    "0/0",
    "(2+3",
    "2+",
    "2 3",
    "Infinity",
    "2**4",
    "Math.sqrt(4)",
    "",
  ])
    assert.throws(() => calculate(expr), expr);
});
test("check answer formats and equivalent values", () => {
  assert.equal(checkAnswer("2/4", { answer: "1/2" }).correct, true);
  assert.equal(checkAnswer("1 1/2", { answer: "3/2" }).correct, true);
  assert.equal(
    checkAnswer("75%", { answer: "75", type: "percent" }).correct,
    true,
  );
  assert.equal(
    checkAnswer("75", { answer: "75", type: "percent" }).correct,
    true,
  );
  assert.equal(
    checkAnswer("0.75", { answer: "75", type: "percent" }).correct,
    false,
  );
  assert.equal(
    checkAnswer("0.5", { answer: "1/2", type: "fraction" }).correct,
    false,
  );
  assert.equal(
    checkAnswer("1/2", { answer: ".5", type: "decimal" }).correct,
    false,
  );
  assert.equal(
    checkAnswer("72", { answer: "72", type: "prime" }).correct,
    false,
  );
  assert.equal(
    checkAnswer("2^3*3^2", { answer: "72", type: "prime" }).correct,
    true,
  );
  assert.equal(checkAnswer("", { answer: "0" }).correct, false);
});
test("prime products only contain prime factors", () => {
  assert.equal(isPrimeProduct("2*2*3"), true);
  assert.equal(isPrimeProduct("2^2 * 3"), true);
  assert.equal(isPrimeProduct("4*3"), false);
  assert.equal(isPrimeProduct("1*2*3"), false);
  assert.equal(isPrimeProduct("2+3"), false);
});
test("expanded curriculum has complete lessons and valid problems", () => {
  const lessonCounts = { fractions: 7, integers: 6, pemdas: 3, factors: 2, decimals: 4, algebra: 5 };
  const orderPracticeCounts = { "pemdas-1": 16, "pemdas-2": 24, "pemdas-3": 24 };
  assert.equal(lessons.length, 27);
  assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length);
  for (const topic of topics)
    assert.equal(
      lessons.filter((l) => l.topic === topic.id).length,
      lessonCounts[topic.id],
    );
  for (const lesson of lessons) {
    assert.equal(
      lesson.problems.length,
      lesson.id.startsWith("integers-add-subtract-")
        ? 25
        : lesson.id === "integers-1"
          ? 25
          : lesson.id === "integers-review"
            ? 24
            : lesson.topic === "fractions"
              ? 12
              : (orderPracticeCounts[lesson.id] ?? (lesson.topic === "algebra" ? (["algebra-one-step", "algebra-two-step"].includes(lesson.id) ? 24 : lesson.problems[0].type === "equation" ? 12 : 16) : lesson.topic === "decimals" ? (lesson.id === "decimals-multiply" ? 6 : 12) : 8)),
    );
    assert.ok(lesson.example.steps.length >= 3);
    assert.ok(lesson.rule);
    for (const p of lesson.problems) {
      assert.ok(p.hint && p.solution);
      assert.equal(
        checkAnswer(p.answer, p).correct,
        true,
        lesson.id + ": " + p.expr,
      );
    }
  }
});
test("arithmetic lesson answers agree with an independently evaluated expression", () => {
  for (const lesson of lessons.filter(
    (l) => !l.id.startsWith("factors") && l.id !== "fractions-2",
  ))
    for (const p of lesson.problems.filter((p) => p.type !== "equivalent")) {
      if (p.type === "algebra") {
        const source = linearTerms(p.expr), answer = linearTerms(p.answer);
        for (const key of new Set([...Object.keys(source), ...Object.keys(answer)])) assert.equal(source[key] || 0, answer[key] || 0, p.expr);
      } else if (p.type === "equation") {
        const [left, right] = p.expr.split("=");
        assert.ok(Math.abs(calculate(left, { x: calculate(p.answer) }) - calculate(right)) < 1e-10, p.expr);
      } else assert.ok(Math.abs(calculate(p.expr, p.variables) - calculate(p.answer)) < 1e-10, lesson.id + ": " + p.expr);
    }
});

test("beginner algebra renders variables and grades combined terms without sampled guesses", () => {
  assert.equal(calculate("3x-2y", { x: -4, y: 5 }), -22);
  assert.equal(calculate("2(x+3)", { x: -1 }), 4);
  assert.match(math("2x+3=11"), /<mi>x<\/mi>/);
  assert.match(math("x/4=-3"), /<mfrac>/);
  assert.doesNotMatch(math("6*x+2(x+1)"), /×/);
  assert.doesNotMatch(math("6*4", { algebra: true }), /×/);
  assert.match(math("6*4"), /×/);
  const problem = { type: "algebra", answer: "5x-4" };
  for (const input of ["5x-4", "-4+5*x"]) assert.equal(checkAnswer(input, problem).correct, true, input);
  for (const input of ["3x+2x-4", "5x+4", "5y-4", "5x-4+x*(x-1)", "alert(1)", ""]) assert.equal(checkAnswer(input, problem).correct, false, input);
});
test("MathML renders fractions and powers and escapes unexpected text", () => {
  assert.match(math("3/4"), /<mfrac>/);
  assert.match(math("(-3)^2"), /<msup>/);
  assert.ok(!math("<img src=x>").includes("<img"));
  assert.match(math("2+3"), /<math /);
});
