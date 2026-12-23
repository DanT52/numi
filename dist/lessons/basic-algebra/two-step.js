export default {
  id: "algebra-two-step", topic: "algebra", title: "Two-step equations",
  subtitle: "Undo operations while keeping both sides equal.", minutes: 25, tool: "calculator",
  rule: "An equation says two sides are equal. Perform the same operation on both sides to keep them equal. Undo addition or subtraction, then undo multiplication or division. Substitute your answer to check it.",
  example: {
    expr: "2x+3=11", answer: "4",
    steps: [
      { text: "Two x blocks and three unit blocks balance eleven units. Our goal is to find the value of one x block.", lines: [["2x+3=11"]], algebraVisual: { kind: "balance", left: "2x+3", right: "11" } },
      { text: "Subtract 3 from BOTH sides to remove the added 3.", lines: [["2x+3-3=11-3"], ["2x=8"]], algebraVisual: { kind: "balance", left: "2x", right: "8" } },
      { text: "Divide BOTH sides by 2. Two equal x blocks share eight units, so each x block is worth four.", lines: [["2x/2=8/2"], ["x=4"]], algebraVisual: { kind: "balance", left: "x", right: "4" } },
      { text: "Replace x with 4 in the original left side to check that it matches the right side.", lines: [["2*4+3", "11"]] },
    ],
  },
  moreExamples: [{ title: "When the coefficient is negative", expr: "-2x+5=13", answer: "-4", steps: [
    { text: "Subtract 5 from both sides.", lines: [["-2x+5-5=13-5"], ["-2x=8"]] },
    { text: "Divide both sides by −2. A positive divided by a negative gives a negative result.", lines: [["(-2x)/(-2)=8/(-2)"], ["x=-4"]] },
    { text: "Check the answer in the original equation.", lines: [["-2*(-4)+5", "13"]] },
  ] }],
  problems: [
    ["2x+3=11", "4", "Subtract 3, then divide by 2, on both sides.", "2x = 8, so x = 4. Check 2 · 4 + 3 = 11."],
    ["3x-4=14", "6", "Add 4 to both sides before dividing by 3.", "3x = 18, so x = 6. Check 3 · 6 − 4 = 14."],
    ["-2x+5=13", "-4", "Subtract 5, then divide by −2.", "−2x = 8, so x = −4. Check (−2) · (−4) + 5 = 13."],
    ["x/3+2=5", "9", "Subtract 2 from both sides, then multiply by 3.", "x ÷ 3 = 3, so x = 9. Check 9 ÷ 3 + 2 = 5."],
    ["4x+7=-5", "-3", "Subtract 7 from both sides, then divide by 4.", "4x = −12, so x = −3. Check 4 · (−3) + 7 = −5."],
    ["5x-6=-21", "-3", "Add 6 to both sides, then divide by 5.", "5x = −15, so x = −3. Check 5 · (−3) − 6 = −21."],
    ["x/2-4=-1", "6", "Add 4 to both sides, then multiply by 2.", "x ÷ 2 = 3, so x = 6. Check 6 ÷ 2 − 4 = −1."],
    ["6-2x=14", "-4", "Subtract 6 from both sides. The coefficient of x is −2.", "−2x = 8, so x = −4. Check 6 − 2 · (−4) = 14."],
    ["5x+8=33", "5", "Subtract 8 from both sides, then divide by 5.", "5x = 25, so x = 5. Check 5(5) + 8 = 33."],
    ["7x-9=12", "3", "Add 9 to both sides, then divide by 7.", "7x = 21, so x = 3. Check 7(3) − 9 = 12."],
    ["x/5+4=-2", "-30", "Subtract 4, then multiply both sides by 5.", "x ÷ 5 = −6, so x = −30. Check −30 ÷ 5 + 4 = −2."],
    ["-3x-2=16", "-6", "Add 2, then divide both sides by −3.", "−3x = 18, so x = −6. Check −3(−6) − 2 = 16."],
  ].map(([expr, answer, hint, solution]) => ({ expr, answer, hint, solution, type: "equation", prompt: "Solve for x. Enter the value of x." })),
};
