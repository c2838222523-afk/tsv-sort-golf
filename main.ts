import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const isDigit = (c: string) => c >= "0" && c <= "9";

// Numeric-aware comparison of two keys: digit runs compare by value
// (any length, leading zeros ignored), other characters by code.
function compareKeys(a: string, b: string): number {
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (isDigit(a[i]) && isDigit(b[j])) {
      let s = i;
      let t = j;
      while (i < a.length && isDigit(a[i])) i++;
      while (j < b.length && isDigit(b[j])) j++;
      const x = a.slice(s, i).replace(/^0+/, "");
      const y = b.slice(t, j).replace(/^0+/, "");
      if (x.length !== y.length) return x.length - y.length;
      if (x !== y) return x < y ? -1 : 1;
    } else {
      if (a[i] !== b[j]) return a[i] < b[j] ? -1 : 1;
      i++;
      j++;
    }
  }
  return (a.length - i) - (b.length - j);
}

const file = readdirSync("/input")[0];
const rows = readFileSync("/input/" + file, "utf8").split("\n");
rows.pop(); // every row ends with LF
const key = (row: string) => row.split("\t")[1];
rows.sort((x, y) => compareKeys(key(x), key(y))); // stable sort
writeFileSync("/output/" + file.replace(/\.in$/, ".out"), rows.join("\n") + "\n");
