// Longest palindromic substring length, one answer per input line.
// Manacher's algorithm in its odd/even radii form: linear time per line,
// and no sentinel characters, so lines containing ^, # or $ are safe
// (those characters are ordinary printable ASCII here).
const fs = require("node:fs");
const path = require("node:path");

// Longest palindromic substring length of one line (a string of
// printable ASCII; comparison is exact, case and spaces count).
function longestPalindrome(s) {
  const n = s.length;
  if (n === 0) return 0;
  let best = 1;

  // Odd lengths: d1[i] = number of odd palindromes centred at i,
  // i.e. the radius count, so the longest centred at i is 2*d1[i]-1.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k;
    const len = 2 * k - 1;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
    if (best === n) return n;
  }

  // Even lengths: d2[i] = radius of the longest even palindrome
  // centred between i-1 and i, so its length is 2*d2[i].
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k;
    const len = 2 * k;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
    if (best === n) return n;
  }
  return best;
}


function main() {
  const inputDir = process.env.INPUT_DIR || "/input";
  const outputDir = process.env.OUTPUT_DIR || "/output";
  const names = fs.readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  names.sort();
  if (names.length === 0) return;
  const inName = names[0];
  const id = inName.slice(0, -3);
  const text = fs.readFileSync(path.join(inputDir, inName), "utf8");

  // Every line ends with LF, the last one too, so splitting leaves an
  // empty piece after the final LF that is not a line: drop exactly it.
  // Empty pieces elsewhere are real empty lines and answer 0.
  const lines = text.split("\n");
  if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();

  const answers = new Array(lines.length);
  for (let i = 0; i < lines.length; i++) {
    answers[i] = String(longestPalindrome(lines[i]));
  }
  const outPath = path.join(outputDir, id + ".out");
  fs.mkdirSync(outputDir, { recursive: true });
  const fd = fs.openSync(outPath, "w", 0o644);
  try {
    fs.writeFileSync(fd, answers.length ? answers.join("\n") + "\n" : "");
  } finally {
    fs.closeSync(fd);
  }
  fs.chmodSync(outPath, 0o644);
}

main();
