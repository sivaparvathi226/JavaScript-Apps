//"Apply" method
const studentInfo = {
    studentdetails : function(qualification,branch) {
        return this.rollno + " " + this.s_name + " "+ qualification + " " +branch ;
    }
}
const student = {
    rollno :1234,
    s_name : "sivaparvathi"
}
console.log(studentInfo.studentdetails.apply(student,["BTECH","CSE"]));

//in call method parameters are passed generally 
// in apply method parameters are passed in an array i.e []