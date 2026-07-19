const text = "the quick brown fox jumps";
const words = text.split(" ");
console.log(`Word count: ${words.length}`);
const upper = words.map((element) => {
  return element.toUpperCase();
});
for (const elements of upper) {
  console.log(`${elements}`);
}
const select = words.filter((highest) => {
  return highest.length >= 5;
});
console.log(`Long words (5+ letters): ${select.length}`);
const slug = words.join("-");
console.log(`Slug:`, slug);
const containFox = words.some((check) => {
  check === "fox";
  return check;
});
console.log(`Contains "Fox":`, containFox);
const longest = upper.reduce((longest, current) => {
  return current.length > longest.length ? current : longest;
});
console.log(`Longest word: ${longest} (${longest.length}  letters)`);
const total = upper.reduce((prev, curr) => {
  return (curr += prev);
});
console.log(`Total letters: ${total.length}`);
