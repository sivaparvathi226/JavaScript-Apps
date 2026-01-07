//Loops In JS
//FOR Loop
for(i=1;i<=10;i++){
    console.log("i value is :" +i) // print 1-10 numbers
}

//While Loop
let j=1;
while( j<=10){
    console.log("j value is : " +j);
    j++;
}

//do-while Loop
let k=1;
do {
    console.log("k value is : " +k);
    k++;
} while (k<=10);

//Loops In Advanced JS(ES-6)
//forin 
//forof
//These Loops Are Used To Get Data From Iterables(array,object,string)
let pnames = ["realme","samsung","vivo","oppo"];
for(let names of pnames) {  //for of
    console.log(names);
}

const empinfo = {
    eid : 1001,
    ename : "siva",
    esal : 60000
}
for(const info in empinfo ) { //for in
    console.log(empinfo[info]);
}


//display each character in vignan
//using for of
let collegeName = ["V","i" ,"g","n","a","n"];
for(let college of collegeName) {
    console.log(college);
}
let collegeNames = "VIGNAN";
for(let college of collegeNames) {
    console.log(college);
}
//using for in 
let collegename = "VIGNAN";
for(let char in collegename){
console.log(collegename[char]);
}