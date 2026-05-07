"use strict";
// Problem-1 Solution
Object.defineProperty(exports, "__esModule", { value: true });
function filterEvenNumbers(numbers) {
    return numbers.filter((num) => num % 2 === 0);
}
console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6, 8, 9, 10]));
// Sample Output:
[2, 4, 6, 8, 10];
// Problem-2 Solution
function reverseString(str) {
    return str.split("").reverse().join("");
}
console.log(reverseString("Shimon"));
// Sample Output:
("nomihS");
function checkType(value) {
    if (typeof value === "string") {
        return "String";
    }
    else {
        return "Number";
    }
}
console.log(checkType("Shimon"));
// Sample Output:
["String"];
// Problem-7 Solution
function getIntersection(arr1, arr2) {
    return arr1.filter((num) => arr2.includes(num));
}
console.log(getIntersection([1, 3, 4, 5], [5, 6]));
// Sample Output:
[5];
//# sourceMappingURL=solution.js.map