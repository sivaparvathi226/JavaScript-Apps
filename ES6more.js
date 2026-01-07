//  Multi-line strings(we use backtick ` )
let info  = ` one of the top college in ap
more recuirements 
support for many activities  `;
console.log(info);
//string interpolation
let f_name = "sivaparvathi";
let l_name = "Mallavarapu";
console.log(`${f_name} ${l_name}`);
//array destructive
let pnames = ["realme","lg","vivo"];
let [brand1,brand2,brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
let movieInfo = {
moviename : "BAHUBALI",
director : "rajamouli",
producer : "shobu"};
let {moviename,director,producer} = movieInfo;
console.log(moviename);
console.log(director);
console.log(producer);
