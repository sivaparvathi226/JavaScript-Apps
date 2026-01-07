// REQUEST DATA GATHERING LOGIC
let button = document.getElementById("demo");
let click_result = document.getElementById("simple");
let trigger_result = document.getElementById("sample");
//BUSINESS LOGIC
let click_count = 0;
let trigger_count = 0;
//debounce method 
function debounce(fn,delay) {
    let timer;
    return function() {
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn();
        } ,delay );
    }
}
const debounce_result = debounce(() => {
    trigger_count++ ;
    trigger_result.innerHTML = `triggered ${trigger_count}`;
},1000)
button.addEventListener("click",() => {
    click_count++ ;
    click_result.innerHTML = `user entered characters  ${click_count}`;
    debounce_result();
}) 

