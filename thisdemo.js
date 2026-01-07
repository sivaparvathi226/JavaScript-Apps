// "This" keyword -used to refers current object information
const emp_info = {
    f_name : "Sivaparvathi",
    l_name : "Mallavarapu",
    empdetails : function () {
        return this.f_name + " " + this.l_name; 
    }
}
console.log(emp_info.empdetails ());