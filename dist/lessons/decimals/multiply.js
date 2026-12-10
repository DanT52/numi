export default {
  id: "decimals-multiply", topic: "decimals",
  title: "Multiplying decimals", subtitle: "Build partial products and place the decimal point.",
  minutes: 15, tool: "calculator",
  rule: "Multiply the digits as whole numbers. Each new row starts one place to the left because the bottom digit is worth ten times as much. Add the decimal-place counts of both factors, then use the sign rules.",
  example: {
    expr: "2.34*(-1.2)", answer: "-2.808",
    steps: [
      { text: "Work out the sign first. A positive times a negative is negative. Multiply the magnitudes and put the negative sign back at the end.", lines: [["2.34*(-1.2)", "-(2.34*1.2)"]] },
      { text: "Temporarily use 234 and 12. Multiply 234 by the bottom ones digit, 2. From the right, 2 × 4 = 8. Next, 2 × 3 = 6. Then 2 × 2 = 4. The first row is 468.", visual: { kind: "columns", label: "Ones partial product", rows: [["", "234"], ["×", "12"], ["=", "468"]] }, lines: [["234*2", "468"]] },
      { text: "Move one place left for the bottom tens digit. That 1 means 10, so write a zero in the ones column and multiply 234 by 1. The second row is 2340. A hundreds digit would start two places left, with two zeros.", visual: { kind: "columns", label: "Multiply by tens, then add both rows", rows: [["", "468"], ["+", "2340"], ["=", "2808"]] }, lines: [["234*10", "2340"], ["468+2340", "2808"]] },
      { text: "2.34 has two decimal places and 1.2 has one. The product needs three decimal places in total. Starting at the right of 2808, count three places left to get 2.808. This undoes the factor of 100 and factor of 10 used earlier.", lines: [["(234/100)*(12/10)", "2808/1000", "2.808"]] },
      { text: "Apply the negative sign from the first step.", lines: [["2.34*(-1.2)", "-2.808"]] },
    ],
  },
  problems: [
    ["2.34*(-1.2)", "-2.808", "234 × 12 = 2808. Use three decimal places and a negative sign."],
    ["-0.45*0.06", "-0.027", "45 × 6 = 270. Four decimal places give 0.0270, which is 0.027. The signs differ."],
    ["12.5*3.04", "38", "125 × 304 = 38000. Three decimal places give 38.000, which is 38."],
    ["(-1.25)*(-0.8)", "1", "125 × 8 = 1000. Three decimal places give 1.000. Matching signs give a positive result."],
    ["0.007*2.6", "0.0182", "7 × 26 = 182. Four decimal places require a leading zero after the point, giving 0.0182."],
    ["-23.6*1.15", "-27.14", "236 × 115 = 27140. Three decimal places give 27.140. Apply the negative sign."],
  ].map(([expr, answer, solution]) => ({ expr, answer, solution, hint: "Multiply the whole-number digits, count both factors’ decimal places, and apply the sign rule.", prompt: "Multiply. Give your answer as a decimal.", type: "decimal" })),
};
