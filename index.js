// Task 1
function addNumbers(a, b) {
  return a + b;
}

const result = addNumbers(5, 7);
console.log(result);

// Task 2
function calculateArea(width, height) {
  return width * height;
}

const rectangleWidth = 5;
const rectangleHeight = 10;
const area = calculateArea(rectangleWidth, rectangleHeight);
console.log(`The area of the rectangle is: ${area}`);

// Task 3
function greet(name) {
  console.log(`Hello, ${name}!`);
}

greet('Alice');
const personName = 'Bob'; // FIXED: Declared the missing variable
greet(personName);

// Task 4
const numbers = [1, 2, 3, 4, 5];

function doubleArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    arr[i] *= 2;
  }
}

doubleArray(numbers);
console.log(numbers);
// FIXED: Removed console.log(nonExistentVariable); - this would throw ReferenceError

// Task 5
function sumNumbers(a, b) {
    // FIXED: Convert to numbers to avoid string concatenation
    return Number(a) + Number(b);
}

const num1 = 5;
const num2 = '2';
const result5 = sumNumbers(num1, num2); // Renamed to avoid variable conflict
console.log(result5);

// Task 6
function multiply(a, b) {
    return a * b;
}

const result6 = multiply(5, '2'); // Renamed to avoid variable conflict
console.log(result6);

// Task 7
const students = [
    { name: 'Alice', age: 20 },
    { name: 'Bob', age: 22 },
    { name: 'Charlie', age: 18 },
];

// Task 8
function calculateAverageAge(studentList) {
    let totalAge = 0;

    for (let i = 0; i < studentList.length; i++) {
        totalAge += studentList[i].age;
    }

    return totalAge / studentList.length;
}

const averageAge = calculateAverageAge(students);
console.log(averageAge);