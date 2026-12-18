# Homework 04 - Grade Calculator

## Description

This project is a JavaScript grade calculator.

The program uses:
- if / else if / else
- Ternary operator
- switch / case
- break
- default
- console.log()

## Grading System

| Score | Grade |
|-------|-------|
| 91-100 | A |
| 81-90 | B |
| 71-80 | C |
| 51-70 | D |
| 0-50 | F |

Passing score: 51

## Terminal Output

```text
Score: 0 | Grade: F | not passed | Try again!
Score: 50 | Grade: F | not passed | Try again!
Score: 51 | Grade: D | passed | You passed!
Score: 71 | Grade: C | passed | Good job!
Score: 81 | Grade: B | passed | Very good!
Score: 91 | Grade: A | passed | Excellent!
Score: 100 | Grade: A | passed | Excellent!
```

## Test Results

| Score | Expected Grade | Program Output |
|-------|----------------|----------------|
| 0 | F | F - not passed |
| 50 | F | F - not passed |
| 51 | D | D - passed |
| 71 | C | C - passed |
| 81 | B | B - passed |
| 91 | A | A - passed |
| 100 | A | A - passed |

## Conclusion

All test cases passed successfully.

The program correctly determines the grade,
checks whether the student passed,
and displays a message using switch.
