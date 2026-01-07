//without CLOSURE
let counter = 1;   //global variable
const counter_result = () => {
    let counter = 0; //local variable (or) local scope
    counter += 1;
    return counter;
};
console.log(counter_result());
console.log(counter_result());
console.log(counter_result());
