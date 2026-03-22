const avengers = [
  "Hulk",
  "Thor",
  "Iron Man",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];
function findLongestWord(stringList) {
  let   longestWord = stringList[0];
  for (let i = 1; i < stringList.length; i++) {
    const currentword = stringList[i];
    if (currentword.length > longestWord.length) {
      longestWord = currentword;
    }
  }
  return longestWord
}
console.log(findLongestWord(avengers));