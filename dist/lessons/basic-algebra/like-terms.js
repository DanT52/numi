export default {
  id: "algebra-like-terms", topic: "algebra", title: "Like terms & the distributive property",
  subtitle: "Group matching terms and multiply every term inside parentheses.", minutes: 25, tool: "calculator",
  rule: "Like terms have the same variable part. Add or subtract their coefficients, and combine constants with constants. Distribute a factor to every term inside parentheses, including its sign.",
  example: {
    expr: "2(x+3)+x", answer: "3x+6",
    steps: [
      { text: "The 2 means two copies of the entire group x + 3. Each group has one x tile and three unit tiles.", lines: [["2(x+3)+x", "(x+3)+(x+3)+x"]], algebraVisual: { kind: "tiles", label: "Two groups and one extra x", groups: [{ x: 1, unit: 3 }, { x: 1, unit: 3 }, { x: 1 }] } },
      { text: "Distribute 2 to both x and 3. Then collect the x terms and the constants.", lines: [["2(x+3)+x", "2x+6+x", "(2x+x)+6"]] },
      { text: "Two x tiles plus one x tile make three x tiles. The six unit tiles remain six.", lines: [["(2x+x)+6", "3x+6"]], algebraVisual: { kind: "tiles", label: "Grouped by matching terms", groups: [{ x: 3 }, { unit: 6 }] } },
    ],
  },
  moreExamples: [{
    title: "Distributing a negative factor", expr: "-2(x-3)+x", answer: "-x+6",
    steps: [
      { text: "Multiply both terms inside the parentheses by −2. A negative times a negative gives a positive constant.", lines: [["-2(x-3)+x", "-2x+6+x"]] },
      { text: "Combine the x terms. Two negative x tiles and one positive x tile leave one negative x tile.", lines: [["-2x+6+x", "(-2+1)*x+6", "-x+6"]], algebraVisual: { kind: "tiles", label: "One negative x and six positive units remain", groups: [{ x: -1 }, { unit: 6 }] } },
      { text: "The simplified expression keeps the same value for every x.", lines: [["-x+6", "6-x"]] },
    ],
  }],
  problems: [
    ["3x+2x", "5x", "Add the coefficients 3 and 2.", "3x + 2x = (3 + 2)x = 5x."],
    ["7x-4x", "3x", "Subtract the coefficients.", "7x − 4x = (7 − 4)x = 3x."],
    ["4x+3+2x", "6x+3", "Group x terms together and keep the constant.", "4x + 2x = 6x. The constant 3 remains, giving 6x + 3."],
    ["8x-5-3x", "5x-5", "Keep the minus sign attached to 3x.", "8x − 3x = 5x. Keep the constant −5 to get 5x − 5."],
    ["2x+3y+x+2y", "3x+5y", "Group the x terms separately from the y terms.", "2x + x = 3x and 3y + 2y = 5y, giving 3x + 5y."],
    ["6x+2-6x", "2", "A term and its opposite cancel.", "6x − 6x = 0, leaving the constant 2."],
    ["2(x+3)", "2x+6", "Multiply both terms inside the group by 2.", "2 · x + 2 · 3 = 2x + 6."],
    ["3(2x+1)", "6x+3", "Distribute 3 to the variable term and the constant.", "3 · 2x = 6x and 3 · 1 = 3, giving 6x + 3."],
    ["4(x-2)", "4x-8", "The second term inside is negative 2.", "4 · x + 4 · (−2) = 4x − 8."],
    ["-2(x+3)", "-2x-6", "Apply the negative factor to both terms.", "−2 · x + (−2) · 3 = −2x − 6."],
    ["5(2x-1)+x", "11x-5", "Expand first, then combine the x terms.", "5(2x − 1) + x = 10x − 5 + x = 11x − 5."],
    ["2(x+4)+3x", "5x+8", "Distribute 2, then group the x terms.", "2x + 8 + 3x = 5x + 8."],
    ["3(x-2)+2(x+1)", "5x-4", "Expand both groups before collecting terms.", "3x − 6 + 2x + 2 = 5x − 4."],
    ["-(x-4)+2x", "x+4", "The minus sign outside means multiply both terms by −1.", "−x + 4 + 2x = x + 4."],
    ["4(2x-3)+5x", "13x-12", "Multiply 4 by both terms, then add 5x.", "8x − 12 + 5x = 13x − 12."],
    ["2(3x+y)-x+3y", "5x+5y", "Expand the group, then combine each kind of variable separately.", "6x + 2y − x + 3y = 5x + 5y."],
  ].map(([expr, answer, hint, solution]) => ({ expr, answer, hint, solution, type: "algebra", prompt: "Expand parentheses and combine like terms." })),
};
