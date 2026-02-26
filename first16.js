//reduce
//In JavaScript, the reduce() method is used on arrays to combine (or "reduce") all elements into a single value — like a sum, product, average, or even an object.


//const result=arr.reduce(call back function,initilization)  //this is the  formate 
/*const arr=[10,20,30,40,50];
const result=arr.reduce((acc,curr)=>{
    //console.log(acc,curr);
acc=acc+curr
return acc;
},0)
console.log(result);
*/

//in short
/*const arr1=[10,20,30,40];
const res=arr1.reduce((acc,curr)=>acc+curr,0);
console.log(res);
*/



const arr=["orange","apple","pineapple","orange","apple","orange","banana","tomato","grapes"];
//final resulr object ka form ma chaiyaa orange:3,apple:2........
const result = arr.reduce((acc, curr) => {
  if (acc.hasOwnProperty(curr)) {
    acc[curr]++;
  } else {
    acc[curr] = 1;
  }
  return acc;
}, {});

console.log(result);
