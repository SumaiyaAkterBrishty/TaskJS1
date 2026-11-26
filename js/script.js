// 1. Create a variable named name


let name = "Sumaiya";
console.log(name);


// 2. Create a variable named age


let age = 21;
console.log(age);


// 3. City and Country


let city = "Dhaka";
let country = "Bangladesh";

console.log(city);
console.log(country);


// 4. Change value from 10 to 20


let number1 = 10;
number1 = 20;

console.log(number1);


// 5. Create a constant PI


const PI = 3.1416;
console.log(PI);


// 6. Combine firstName and lastName


let firstName = "Sumaiya";
let lastName = "Akter";

let fullName = firstName + " " + lastName;
console.log(fullName);


// 7. Increase price by 100


let price = 500;
price = price + 100;

console.log(price);


// 8. Swap values of a and b


let a = 10;
let b = 20;

let temp = a;
a = b;
b = temp;

console.log(a);
console.log(b);


// 9. Product information


let productName = "Laptop";
let productPrice = 50000;
let quantity = 2;

console.log(productName);
console.log(productPrice);
console.log(quantity);


// 10. Update value from 50 to 100


let number2 = 50;
number2 = 100;

console.log(number2);// 11. String
let myString = "Hello JavaScript";
console.log(typeof myString);


// 12. Number


let myNumber = 100;
console.log(typeof myNumber);


// 13. Boolean


let isActive = true;
console.log(typeof isActive);


// 14. Null


let myNull = null;
console.log(typeof myNull);


// 15. Undefined


let myUndefined;
console.log(typeof myUndefined);


// 16. Array


let numbers = [10, 20, 30, 40, 50];
console.log(typeof numbers);


// 17. Object


let person = {
    name: "Sumaiya",
    age: 21,
    city: "Dhaka"
};

console.log(person);


// 18. Check data types


console.log(typeof "JavaScript");
console.log(typeof 100);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);


// 19. Compare String and Number


let stringNumber = "100";
let numberValue = 100;

console.log(typeof stringNumber);
console.log(typeof numberValue);


// 20. Change String to Number


let value = "Hello";
console.log(typeof value);

value = 100;
console.log(typeof value);


// 21. Arithmetic Operators


let x = 20;
let y = 10;

console.log(x + y); // Addition: 30
console.log(x - y); // Subtraction: 10
console.log(x * y); // Multiplication: 200
console.log(x / y); // Division: 2


// 22. Modulus Operator


let num1 = 25;
let num2 = 4;

console.log(num1 % num2); // 1


// 23. Comparison Operators


let a1 = 10;
let b1 = 5;

console.log(a1 > b1);  // true
console.log(a1 < b1);  // false
console.log(a1 === b1); // false
console.log(a1 !== b1); // true


// 24. Check whether age is greater than 18


let age1 = 20;

console.log(age1 > 18); // true


// 25. Logical AND and OR


let a2 = 15;
let b2 = 10;

console.log(a2 > 10 && b2 < 20); // true
console.log(a2 < 10 || b2 > 5);  // true


// 26. Increment Operator


let number3 = 7;

number3++;
console.log(number3); // 8


// 27. Decrement Operator


let number4 = 10;

number4--;
console.log(number4); // 9


// 28. Ternary Operator


let num = 15;

let result = num > 10 ? "Greater than 10" : "Not greater than 10";

console.log(result);


// 29. Assignment Operators


let a3 = 10;

a3 += 5;
console.log(a3); // 15

a3 -= 5;
console.log(a3); // 10

a3 *= 2;
console.log(a3); // 20

a3 /= 2;
console.log(a3); // 10


// 30. Find the greater number using Ternary Operator


let number5 = 50;
let number6 = 30;

let greater = number5 > number6 ? number5 : number6;

console.log(greater); // 50