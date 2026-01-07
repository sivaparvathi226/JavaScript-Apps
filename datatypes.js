//data types in javascript
var empid = 2001;
console.log(typeof empid); //number
var esalary = 49000.99;
console.log(typeof esalary); //number
var enumber = 6281260028;
console.log(typeof enumber); //number
var ename = "siva";
console.log(typeof ename); //string
var pemp = false;
console.log(typeof pemp); //boolean
var pf = null;
console.log(typeof pf); //object
var esi;
console.log(typeof esi); //undefined
var empdesg = ["hr", "developer", "manager"];
console.log(typeof empdesg); //object
var custinfo = { cid: 1001, cname: "siva", cadd: "addanki" };
console.log(typeof custinfo); //object

// ES-6 new data types
var tcsturnover = BigInt(2226241702134567823);
console.log(typeof tcsturnover); //Big Int
var pname = Symbol("realme");
var pname1 = Symbol("realme");
console.log(typeof pname); //symbol
console.log(typeof pname1); //symbol
