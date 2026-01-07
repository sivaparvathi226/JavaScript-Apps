// with CLOSURE
const counter_result =(() => { 
    let counter = 0;
    return function() {
        counter += 1;
        return counter;
    }
})(); //self invoking i.e extra() 
console.log(counter_result());
console.log(counter_result());
console.log(counter_result());
