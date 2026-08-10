function bonusScore(scores) {
    // Write your code here…

  if (!Array.isArray(scores) || scores.length === 0) {
    return "Invalid";
  }

  for (let score of scores) {
    if (typeof score !== "number") {
      return "Invalid";
    }
  }

  let updatedScores = scores.map(score => score + 10);
  let total = updatedScores.reduce((sum, score) => sum + score, 0);

  return total;
}
console.log(bonusScore([80, 65, 90, 75]));

console.log(bonusScore([100]));

console.log(bonusScore([0, 10]));

console.log(bonusScore([]));

console.log(bonusScore("scores"));

console.log(bonusScore([80, "90", 70]));