export default {
  id: "algebra-one-step", topic: "algebra", title: "One-step equations",
  subtitle: "Undo one operation to find the value of x.", minutes: 20, tool: "calculator",
  rule: "Keep the equation balanced by doing the same thing to both sides. Undo addition with subtraction, subtraction with addition, multiplication with division, and division with multiplication.",
  example: { expr: "x+5=12", answer: "7", steps: [
    { text: "An unknown x block and five units balance twelve units.", lines: [["x+5=12"]], algebraVisual: { kind: "balance", left: "x+5", right: "12" } },
    { text: "Subtract five from both sides. This removes the five added units.", lines: [["x+5-5=12-5"], ["x=7"]], algebraVisual: { kind: "balance", left: "x", right: "7" } },
    { text: "Check by putting seven into the original equation.", lines: [["7+5", "12"]] },
  ] },
  moreExamples: [{ title: "Undo multiplication by a negative", expr: "-2x=10", answer: "-5", steps: [
    { text: "The coefficient −2 multiplies x. Divide both sides by −2.", lines: [["(-2x)/(-2)=10/(-2)"]] },
    { text: "The coefficient cancels on the left. The right side is negative because the signs differ.", lines: [["x=-5"]], algebraVisual: { kind: "balance", left: "x", right: "-5" } },
    { text: "Check the product in the original equation.", lines: [["-2*(-5)", "10"]] },
  ] }],
  problems: [
    ["x+5=12", "7", "Subtract 5 from both sides.", "x = 12 − 5 = 7. Check 7 + 5 = 12."],
    ["x-4=3", "7", "Add 4 to both sides.", "x = 3 + 4 = 7. Check 7 − 4 = 3."],
    ["x+6=-2", "-8", "Subtract 6 from both sides.", "x = −2 − 6 = −8. Check −8 + 6 = −2."],
    ["x-(-3)=10", "7", "Subtracting −3 means adding 3. Undo that addition.", "x + 3 = 10, so x = 7. Check 7 − (−3) = 10."],
    ["3x=18", "6", "Divide both sides by 3.", "x = 18 ÷ 3 = 6. Check 3(6) = 18."],
    ["-2x=10", "-5", "Divide both sides by −2.", "x = 10 ÷ (−2) = −5. Check −2(−5) = 10."],
    ["x/4=-3", "-12", "Multiply both sides by 4.", "x = −3(4) = −12. Check −12 ÷ 4 = −3."],
    ["x/(-5)=2", "-10", "Multiply both sides by −5.", "x = 2(−5) = −10. Check −10 ÷ (−5) = 2."],
    ["x+9=4", "-5", "Subtract 9 from both sides.", "x = 4 − 9 = −5. Check −5 + 9 = 4."],
    ["x-8=-13", "-5", "Add 8 to both sides.", "x = −13 + 8 = −5. Check −5 − 8 = −13."],
    ["-4x=-28", "7", "Divide both sides by −4.", "x = −28 ÷ (−4) = 7. Check −4(7) = −28."],
    ["x/6=0.5", "3", "Multiply both sides by 6.", "x = 0.5(6) = 3. Check 3 ÷ 6 = 0.5."],
  ].map(([expr, answer, hint, solution]) => ({ expr, answer, hint, solution, type: "equation", prompt: "Solve for x. Enter the value of x." })),
};
