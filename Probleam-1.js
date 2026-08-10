function studentIntroduction(student) {

  // Check if input is an object
  if (typeof student !== "object" || student === null) {
    return "Invalid";
  }

  if (
    student.name === undefined ||
    student.age === undefined ||
    student.course === undefined
  ) {
    return "Invalid";
  }

  // Template Literal
  return `My name is ${student.name}. I am ${student.age} years old. I am learning ${student.course}.`;
}

console.log(studentIntroduction({ name: "Rafi", age: 18, course: "JavaScript" }));
console.log(studentIntroduction({ name: "Jane", age: 22 }));
console.log(studentIntroduction(null));
console.log(studentIntroduction({ name: "Rokon", age: 34, course: "Python" }));