# The Four Pillars of OOP in TypeScript

## Introduction
Object-Oriented Programming (OOP) is a programming approach used to organize and manage complex applications. In TypeScript, the four pillars of OOP are Inheritance, Polymorphism, Abstraction, and Encapsulation. These concepts help developers write cleaner and more maintainable code.

## 1. Inheritance
Inheritance allows one class to acquire the properties and methods of another class. This promotes code reuse and reduces duplication.

typescript
class Person {
  name: string = "Shimon";
}

class Student extends Person {
  grade: string = "A";
}

## 2. Polymorphism
Polymorphism allows methods to behave differently depending on the object that uses them.

class Animal {
  sound(): string {
    return "Animal Sound";
  }
}

class Dog extends Animal {
  sound(): string {
    return "Bark";
  }
}

## 3. Abstraction
Abstraction hides unnecessary implementation details and exposes only essential features.

abstract class Payment {
  abstract pay(amount: number): void;
}

## 4. Encapsulation
Encapsulation protects data by restricting direct access to class properties.

class BankAccount {
  private balance: number = 0;
}

## Conclusion
The four pillars of OOP help developers build scalable and maintainable TypeScript applications. They simplify complex logic, improve code structure, and support long-term project growth.