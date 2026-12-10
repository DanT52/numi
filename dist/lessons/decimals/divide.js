export default {
  id: "decimals-divide", topic: "decimals",
  title: "Dividing decimals", subtitle: "Make the divisor a whole number, then divide.",
  minutes: 15, tool: "calculator",
  rule: "The dividend is the number being divided. The divisor is what you divide by. The quotient is the answer. Shift BOTH numbers right by the number of decimal places in the divisor. Divide by that whole-number divisor, carrying the dividend’s decimal point straight up into the quotient.",
  example: {
    expr: "7.875/0.25", answer: "31.5",
    steps: [
      { text: "The dividend is 7.875 and the divisor is 0.25. They can have different numbers of decimal places. Choose the shift using the divisor, which has two decimal places.", lines: [["7.875*100", "787.5"], ["0.25*100", "25"]], visual: { kind: "shift", label: "Multiply both numbers by 100", rows: [["Dividend", "7.875", "787.5"], ["Divisor", "0.25", "25"]] } },
      { text: "Multiplying both numbers by 100 keeps their ratio and quotient the same. The dividend may still have a decimal point after the shift.", lines: [["7.875/0.25", "787.5/25"]] },
      { text: "25 does not fit into 7, so start with 78. It fits 3 times. Write 3 above the 8, subtract 75, then bring down the next digit, 7. This leaves 37.", visual: { kind: "division", label: "Start long division", divisor: "25", dividend: "787.5", quotient: "31.5", rows: [["", "31.5", "Quotient"], ["", "787.5", "Dividend"], ["−", "750.0", "30 × 25"], ["", "37.5", "Remaining"]] }, lines: [["787.5-750", "37.5"]] },
      { text: "25 fits into 37 once. Write 1 above the 7 and subtract 25. Now bring the decimal point straight up into the quotient and bring down the 5. The remaining 12.5 contains five tenths of 25.", lines: [["37.5-25", "12.5"], ["12.5/25", "0.5"]], visual: { kind: "division", label: "Continue through the decimal point", divisor: "25", dividend: "787.5", quotient: "31.5", rows: [["", "31.5", "Quotient"], ["", "37.5", "Remaining"], ["−", "25.0", "1 × 25"], ["", "12.5", "Remaining"], ["−", "12.5", "0.5 × 25"], ["=", "0.0", "No remainder"]] } },
      { text: "The quotient is 31.5. Check by multiplying it by the original divisor. For signed division, matching signs give positive and different signs give negative.", lines: [["31.5*0.25", "7.875"], ["7.875/0.25", "31.5"]] },
    ],
  },
  moreExamples: [{ title: "When the dividend needs extra zeros", expr: "-6.3/0.045", answer: "-140", steps: [
    { text: "The divisor has three decimal places. Pad the dividend to −6.300, then multiply both numbers by 1000.", visual: { kind: "shift", label: "Shift both numbers three places", rows: [["Dividend", "−6.300", "−6300"], ["Divisor", "0.045", "45"]] }, lines: [["-6.3/0.045", "-6300/45"]] },
    { text: "Divide the magnitudes. 45 fits into 63 once, leaving 18. Bring down a zero to make 180. It fits four times, leaving zero. Bring down the final zero and write zero in the quotient.", lines: [["6300/45", "140"]] },
    { text: "The signs differ, so the quotient is negative. Check with the original divisor.", lines: [["-6.3/0.045", "-140"], ["-140*0.045", "-6.3"]] },
  ] }],
  problems: [
    ["7.875/0.25", "31.5", "Multiply both numbers by 100 to get 787.5 ÷ 25 = 31.5."],
    ["-6.3/0.045", "-140", "Multiply both numbers by 1000 to get −6300 ÷ 45 = −140."],
    ["(-0.084)/(-1.2)", "0.07", "Multiply both numbers by 10 to get −0.84 ÷ (−12). Matching signs give 0.07."],
    ["125.4/0.6", "209", "Multiply both numbers by 10 to get 1254 ÷ 6 = 209. Keep the zero in the tens place."],
    ["3.6/(-0.08)", "-45", "Pad 3.6 to 3.60. Multiply both numbers by 100 to get 360 ÷ (−8) = −45."],
    ["0.009/0.3", "0.03", "Multiply both numbers by 10 to get 0.09 ÷ 3 = 0.03. Check that 0.03 × 0.3 = 0.009."],
  ].map(([expr, answer, solution]) => ({ expr, answer, solution, hint: "Shift both numbers the same number of places until the divisor is a whole number. Then divide and check the sign.", prompt: "Divide. Give your answer as a decimal.", type: "decimal" })),
};
