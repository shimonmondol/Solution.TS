// Problem-1 Solution

function filterEvenNumbers(numbers: number[]): number[] {
  return numbers.filter((num) => num % 2 === 0);
}

filterEvenNumbers([1, 2, 3, 4, 5, 6, 8, 9, 10]);

// Sample Output:
[2, 4, 6, 8, 10];

// Problem-2 Solution

function reverseString(str: string): string {
  return str.split("").reverse().join("");
}

reverseString("Shimon");

// Sample Output:
("nomihS");

// Problem-3 Solution

type StringOrNumber = string | number;
function checkType(value: StringOrNumber): string {
  if (typeof value === "string") {
    return "String";
  } else {
    return "Number";
  }
}

checkType("Shimon");

// Sample Output:
String;

// Problem-7 Solution

function getIntersection(arr1: number[], arr2: number[]): number[] {
  return arr1.filter((num) => arr2.includes(num));
}

getIntersection([1, 3, 4, 5], [5, 6]);

// Sample Output:
[5];
