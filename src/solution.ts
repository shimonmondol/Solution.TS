// Problem-1 Solution

function filterEvenNumbers(numbers: number[]): number[] {
  return numbers.filter((num) => num % 2 === 0);
}

filterEvenNumbers([1, 2, 3, 4, 5, 6, 8, 9, 10]);

// Sample Output:
// [2, 4, 6, 8, 10]

// Problem-2 Solution

function reverseString(str: string): string {
  return str.split("").reverse().join("");
}

reverseString("Shimon");

// Sample Output:
// "nomihS"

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
// String

// Problem-4 Solution

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Sample Input:
const user = { id: 1, name: "Shimon Mondol", age: 28 };
getProperty(user, "name");

// Sample Output:
// "Shimon Mondol"

// Problem-5 Solution
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(book: Book): Book & { isRead: boolean } {
  return {
    ...book,
    isRead: true,
  };
}

// Sample Input:
const myBook = {
  title: "TypeScript Guide",
  author: "Shimon Mondol",
  publishedYear: 2026,
};

toggleReadStatus(myBook);

// Sample Output:
// {
//   title: 'TypeScript Guide',
//   author: 'Shimon Mondol',
//   publishedYear: 2026,
//   isRead: true
// }

// Problem-6 Solution
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// Sample Input:
const student = new Student("Shimon", 28, "A");
student.getDetails();

// Sample Output:
// Name: Shimon, Age: 28, Grade: A

// Problem-7 Solution

function getIntersection(arr1: number[], arr2: number[]): number[] {
  return arr1.filter((num) => arr2.includes(num));
}

getIntersection([1, 3, 4, 5], [5, 6]);

// Sample Output:
// [5]
