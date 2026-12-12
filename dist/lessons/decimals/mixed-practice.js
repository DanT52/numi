export default {
  id: "decimals-mixed", topic: "decimals",
  title: "Signed decimals: mixed practice",
  subtitle: "Choose the right method for sums, differences, products, and quotients.",
  minutes: 25, tool: "calculator",
  rule: "Align decimal points when adding or subtracting. Count both factors’ decimal places when multiplying. Shift both numbers equally when dividing by a decimal. Check the signs at each step, and follow the order of operations in longer expressions.",
  example: {
    expr: "-12.6+(-1.25)*(-2.4)-3.15/0.9", answer: "-13.1",
    steps: [
      {
        text: "Multiply and divide before adding or subtracting. The two negative factors give a positive product. Multiply 125 by 24, then use three decimal places.",
        lines: [["(-1.25)*(-2.4)", "3000/1000", "3"]],
      },
      {
        text: "For division, shift both numbers one place right so the divisor is a whole number. The dividend still has a decimal point.",
        lines: [["3.15/0.9", "31.5/9", "3.5"]],
      },
      {
        text: "Copy the expression with the product and quotient simplified. Now add and subtract from left to right.",
        lines: [["-12.6+(-1.25)*(-2.4)-3.15/0.9", "-12.6+3-3.5", "-9.6-3.5"]],
      },
      {
        text: "Subtracting positive 3.5 from negative 9.6 moves farther below zero. Align the decimal points, add the magnitudes, and keep the negative sign.",
        lines: [["-9.6-3.5", "-(9.6+3.5)", "-13.1"]],
      },
    ],
  },
  problems: [
    ["18.045+(-27.6)", "-9.555", "Pad 27.6 to 27.600 and compare the magnitudes.", "27.600 − 18.045 = 9.555. The larger magnitude is negative, so the result is −9.555."],
    ["-0.75+12.008", "11.258", "Align 0.750 and 12.008 before subtracting their magnitudes.", "12.008 − 0.750 = 11.258. The positive term has the larger magnitude."],
    ["5.02-(-0.678)", "5.698", "Rewrite subtraction of a negative as addition.", "5.02 − (−0.678) = 5.020 + 0.678 = 5.698."],
    ["-14.3-0.095", "-14.395", "Both contributions are negative. Add their magnitudes.", "14.300 + 0.095 = 14.395. Apply the negative sign to get −14.395."],
    ["-2.45*1.6", "-3.92", "Multiply the digits, use three decimal places, then check the sign.", "245 × 16 = 3920. Three decimal places give 3.920. Different signs give −3.92."],
    ["(-0.125)*(-0.48)", "0.06", "Matching signs give a positive product. Count five decimal places in total.", "125 × 48 = 6000. Five decimal places give 0.06000, which is 0.06."],
    ["-8.64/0.24", "-36", "Shift both numbers two places right and divide the magnitudes.", "−8.64 ÷ 0.24 = −864 ÷ 24 = −36. Check that −36 × 0.24 = −8.64."],
    ["(-0.078)/(-1.2)", "0.065", "Shift both numbers one place right. The matching signs make the quotient positive.", "−0.078 ÷ (−1.2) becomes −0.78 ÷ (−12). Since 12 × 0.065 = 0.78, the quotient is 0.065."],
    ["4.5+(-0.75)*6", "0", "Multiply before adding. A negative times a positive is negative.", "(−0.75) × 6 = −4.5. Then 4.5 + (−4.5) = 0."],
    ["(12.8-15.35)/(-0.5)", "5.1", "Subtract inside the parentheses first, then divide the signed result.", "12.80 − 15.35 = −2.55. Shift both numbers one place to get −25.5 ÷ (−5) = 5.1."],
    ["-3.6/1.2+2.75", "-0.25", "Divide first, then align decimal places for the addition.", "−3.6 ÷ 1.2 = −36 ÷ 12 = −3. Then −3.00 + 2.75 = −0.25."],
    ["(-1.5)*(-2.4)-0.84/0.7", "2.4", "Calculate the product and quotient before subtracting.", "(−1.5) × (−2.4) = 3.6. The quotient 0.84 ÷ 0.7 = 8.4 ÷ 7 = 1.2. Finish with 3.6 − 1.2 = 2.4."],
  ].map(([expr, answer, hint, solution]) => ({
    expr, answer, hint, solution,
    prompt: "Calculate. Give your answer as a decimal.", type: "decimal",
  })),
};
