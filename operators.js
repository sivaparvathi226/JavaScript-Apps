// operators in javascript

// arithmetic operators
let a = 10;
let b = 20;

console.log(a + b); // add
console.log(a - b); // sub
console.log(a * b); // mul
console.log(a / b); // div
console.log(a % b); // mod div

//  tricky cases
console.log(a + b + "hi"); // number + number + string
console.log("hi" + a + b); // string + number + number
console.log("20" - "10"); // string subtraction
console.log("20" * "10"); // string multiplication
console.log("20" / "2"); // string division
console.log(20 / "hi"); // NaN

// comparison operators
console.log(a == b); // equal to (value)
console.log(a === b); // strict equal to (value + type)
console.log(a != b); // not equal to
console.log(a !== b); // strict not equal to
console.log(a > 5); // greater than
console.log(a < 20); // less than
console.log(a >= 10); // greater than or equal to
console.log(a <= 9); // less than or equal to

// logical operators
let age = 25;

console.log(age > 18 && age < 60); // logical AND
console.log(age > 18 || age > 60); // logical OR
console.log(!(age > 18)); // logical NOT

// assignment operators
let x = 10;

console.log(x); // assignment
x += 5; // add and assign
console.log(x);
x -= 3; // subtract and assign
console.log(x);
x *= 2; // multiply and assign
console.log(x);
x /= 4; // divide and assign
console.log(x);
x %= 3; // modulus and assign
console.log(x);

// increment and decrement operators
let n = 5;

console.log(n++); // post-increment
console.log(n);
console.log(++n); // pre-increment
console.log(n);
console.log(n--); // post-decrement
console.log(n);
console.log(--n); // pre-decrement
console.log(n);

// string operators
let s1 = "hi";
let s2 = "js";

console.log(s1 + s2); // string concatenation
console.log(s1 + " " + s2); // string concatenation with space
s1 += " language"; // append string
console.log(s1);

// ternary operator
let marks = 45;

console.log(marks >= 50 ? "Pass" : "Fail"); // conditional operator

// bitwise operators
let p = 5;
let q = 3;

console.log(p & q); //  AND
console.log(p | q); //  OR
console.log(p ^ q); //  XOR
console.log(~p); //  NOT
console.log(p << 1); // left shift
console.log(p >> 1); // right shift
