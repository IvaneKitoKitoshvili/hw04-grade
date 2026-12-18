// Homework 04: Grade checker (0-100)

function checkGrade(score) {
  let grade;

  if (score >= 91 && score <= 100) {
    grade = "A";
  } else if (score >= 81 && score <= 90) {
    grade = "B";
  } else if (score >= 71 && score <= 80) {
    grade = "C";
  } else if (score >= 51 && score <= 70) {
    grade = "D";
  } else if (score >= 0 && score <= 50) {
    grade = "F";
  } else {
    console.log("Invalid score: " + score);
    return;
  }

  const result = score >= 51 ? "passed" : "not passed";
  let message;

  switch (grade) {
    case "A":
      message = "Excellent!";
      break;
    case "B":
      message = "Very good!";
      break;
    case "C":
      message = "Good!";
      break;
    case "D":
      message = "Passed!";
      break;
    case "F":
      message = "Try again!";
      break;
    default:
      message = "Unknown grade";
      break;
  }

  console.log(`Score: ${score} | Grade: ${grade} | ${result} | ${message}`);
}

[0, 50, 51, 91, 100].forEach(checkGrade);
