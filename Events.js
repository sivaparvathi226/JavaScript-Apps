function buttonresult() {
    alert("hi");
}
let btnvalue = document.getElementById("demo");
btnvalue.addEventListener("click",buttonresult);
// click logic with arrow function
const buttonresult1 = () => {
    alert("hello");
}
let btnvalue1 = document.getElementById("demo1");
btnvalue1.addEventListener("click",buttonresult1);
//mouse over mouse out logic
let h1value = document.getElementById("sample");
const mouseoverlogic = () => {
h1value.style.color = "blue";
}
const mouseoutlogic = () => {
h1value.style.color = "";
}
h1value.addEventListener("mouseover",mouseoverlogic);
h1value.addEventListener("mouseout",mouseoutlogic);
