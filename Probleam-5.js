function generateLeaderboard(students) {

  if (!Array.isArray(students)) {
    return "Invalid";
  }

  if (students.length === 0) {
    return "Invalid";
  }

  for (let student of students) {

    if (
      student.name === undefined ||
      student.score === undefined
    ) {
      return "Invalid";
    }

    if (typeof student.score !== "number") {
      return "Invalid";
    }
  }
  let qualified = students.filter(student => student.score >= 70);
  let names = qualified.map(student => student.name.toUpperCase());
  return names.slice(0, 3);
}


console.log(
  generateLeaderboard([
    { name: "Rafi", score: 90 },
    { name: "Sadia", score: 65 },
    { name: "Karim", score: 85 },
    { name: "Nafis", score: 75 }
  ])
);

console.log(
  generateLeaderboard([
    { name: "A", score: 70 },
    { name: "B", score: 71 }
  ])
);

console.log(generateLeaderboard([]));

console.log(generateLeaderboard("students"));

console.log(
  generateLeaderboard([
    { name: "Rafi" }
  ])
);

console.log(
  generateLeaderboard([
    { name: "Rafi", score: "90" }
  ])
);