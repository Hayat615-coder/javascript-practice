const text = "the cat sat on the mat the cat ran";
const words = text.split(" ");
console.log(`Total words: ${words.length}`);
const freq = words.reduce((previous, current) => {
  previous[current] = (previous[current] || 0) + 1;
  return previous;
}, {});
const sorted = Object.entries(freq).sort(
  (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
);

for (const [word, count] of sorted) {
  console.log(`${word.toUpperCase()} → ${count}`);
}
const unique = Object.keys(sorted);
console.log("unique words:", unique.length);
const [word, count] = sorted[0];
console.log(`most common: ${word} (${count} times)`);
const repeatedWords = sorted
  .filter(([_, count]) => count > 1)
  .map(([word]) => word);

console.log(`Repeated words: ${repeatedWords.join(", ")}`);
