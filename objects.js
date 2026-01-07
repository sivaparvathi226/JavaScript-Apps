// Objects in JS
const movieInfo = {
    moviename : "akanda2",
    heroname : "balayya",
    directorname : "boyapati"
}
// How To Get
console.log(movieInfo.directorname); //using dot operator

console.log(movieInfo["heroname"]); //by using property name 


for(let info in movieInfo) {         //to print all values we use forin loop concept
    console.log(movieInfo[info]);
}

//ES-6 + New Features
//"Object.keys"
Object.keys(movieInfo).forEach(( keys)=> {
console.log(keys);
})
//"Object.values"
Object.values(movieInfo).forEach((values) => {
    console.log(values);
})

//to get both keys and values
//Object.entries
Object.entries(movieInfo).forEach((entry) => {
console.log(entry[0]+ " " + entry[1]);
});
//forof
for (let [info,infoval] of Object.entries(movieInfo)) {
 console.log(info + " " + infoval) ; 
}

//Nested object 
const myObj = {
    name: "John",
    age: 30,
    cars: [
      {name:"Ford", models:["Fiesta", "Focus", "Mustang"]},
      {name:"BMW", models:["320", "X3", "X5"]},
      {name:"Fiat", models:["500", "Panda"]}
    ]
  }
  console.log(myObj.cars[0].models);

//Cart Object
const placeorder = {
    products:[
        {pid:22, pname:"drone" ,price:10000},
        {pid:26, pname:"Ac",price:30000}
    ],
    shippingaddress:{
        area:"vadlamudi",
        street:"vignanclg",
        pincode:522213
    },
    userinfo:{
        uid:1001,
        uname:"siva"
    }
}
console.log(placeorder.userinfo.uname);