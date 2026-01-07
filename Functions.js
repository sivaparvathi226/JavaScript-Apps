//Function in JS
//function without parameters
function showMessage() {
    console.log("Welcome To JS functions");
}
showMessage(); // function call

//function with parameters
function sumNumbers (a,b) {
    console.log("sum is : " + (a+b));
}
sumNumbers(10,20); //function call

//function with return value 
function mulnums (c, d) {
    return c * d;
}
let result = mulnums(22,26); //function call
console.log("product is : " + result);

//new function syntax in ES-6
//Arrow function
const arrowdemo = () => { 
    console.log("arrow function demo");
}
arrowdemo(); 

//arrow function with parameters
const addnums = (a,b) => {
    console.log("add is : " +(a+b));
}
addnums(22,26);

// in a simple way  for single statements 
const addnums1 = (a,b) => a+b;
addnums1(22,26);
console.log(addnums1(22,26));

//arrow function with return a value 
const mulnum = (a,b) => a * b;
let res =  mulnum(10,22);
console.log("product is ; " + res);






