export default {
  id: "decimals-add-subtract", topic: "decimals",
  title: "Adding & subtracting signed decimals",
  subtitle: "Line up place values, then work with the signs.",
  minutes: 20, tool: "calculator",
  rule: "Line up decimal points and add trailing zeros to fill empty places. Use the signed-number rules. Subtracting a negative becomes addition.",
  example: {
    expr: "11.233+(-600.29)", answer: "-589.057",
    steps: [
      { text: "Rewrite the negative addition as subtraction. Opposite signs mean we subtract the smaller magnitude from the larger.", lines: [["11.233+(-600.29)", "11.233-600.29"]] },
      { text: "Write 600.29 as 600.290. Align hundreds, tens, ones, tenths, hundredths, and thousandths. Trailing zeros keep the same value.", visual: { kind: "columns", label: "Subtract aligned magnitudes", rows: [["", "600.290"], ["−", "11.233"], ["=", "589.057"]] }, lines: [["600.29", "600.290"]] },
      { text: "Subtract from right to left. For the thousandths, borrow one hundredth so 10 − 3 = 7. Eight hundredths remain, giving 8 − 3 = 5. The tenths give 2 − 2 = 0. For the whole-number part, regroup 600 as 5 hundreds, 9 tens, and 10 ones. Subtract 11 to get 589.", lines: [["600.290-11.233", "589.057"]] },
      { text: "600.29 has the larger magnitude and is negative, so the result is negative.", lines: [["11.233+(-600.29)", "-589.057"]] },
    ],
  },
  moreExamples: [{
    title: "Subtracting a negative decimal", expr: "-4.8-(-12.035)", answer: "7.235",
    steps: [
      { text: "Change subtraction of a negative into addition.", lines: [["-4.8-(-12.035)", "-4.8+12.035"]] },
      { text: "Align the decimals and fill empty places with zeros.", lines: [["12.035-4.800", "7.235"]], visual: { kind: "columns", label: "Subtract the magnitudes", rows: [["", "12.035"], ["−", "4.800"], ["=", "7.235"]] } },
      { text: "The positive magnitude is greater, so the answer is positive.", lines: [["-4.8+12.035", "7.235"]] },
    ],
  }],
  problems: [
    ["11.233+(-600.29)", "-589.057", "11.233 + (−600.290) has opposite signs. Subtract 11.233 from 600.290 and keep the negative sign."],
    ["-8.4+3.075", "-5.325", "Use 8.400 − 3.075 = 5.325. The larger magnitude is negative."],
    ["24.06-7.895", "16.165", "Align 24.060 and 7.895, then regroup and subtract to get 16.165."],
    ["-15.27-2.008", "-17.278", "Both contributions are negative. Add 15.270 and 2.008, then apply the minus sign."],
    ["6.005-(-0.87)", "6.875", "Subtracting a negative gives 6.005 + 0.870 = 6.875."],
    ["-0.625+(-12.9)", "-13.525", "Add 0.625 and 12.900, then keep the negative sign."],
    ["105.2-108.045", "-2.845", "108.045 − 105.200 = 2.845. The amount subtracted is larger, so the answer is negative."],
    ["-42.007-(-50.3)", "8.293", "Rewrite as −42.007 + 50.300. Subtract the magnitudes to get positive 8.293."],
    ["0.09+(-0.0075)", "0.0825", "Write 0.0900 − 0.0075 = 0.0825."],
    ["-3.456+10.2", "6.744", "Line up 10.200 and 3.456. Their difference is 6.744, with a positive sign."],
    ["250-(-0.375)", "250.375", "Write 250 as 250.000. Subtracting a negative gives 250.000 + 0.375."],
    ["-0.8-0.045", "-0.845", "Rewrite as −0.800 − 0.045. Add the magnitudes and keep the negative sign."],
  ].map(([expr, answer, solution]) => ({ expr, answer, solution, hint: "Align the decimal points, add trailing zeros, and check the signs.", prompt: "Add or subtract. Give your answer as a decimal.", type: "decimal" })),
};
