//rest parameter
const nums = (a, b, ...c) => {
  //keeping the value in the rest of the parameter
  console.log(a);
  console.log(b);
  console.log(c);
};
nums(10, 20, 30, 40);

//default parameters
//here default parameters are only for the last parameters ie here a=10 ,b is not valid    
const addNums = (a ,b = 20)  =>
{
    console.log(a+b);
}
addNums(40);
