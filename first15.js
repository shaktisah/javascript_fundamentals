//remaning concept..miscoception

// let user={
//     name:"shakti",
//     age:21,
// }

// console.log(Object.getOwnPropertyDescriptor(user,"name"));


//for of loop:access the value

/*const arr=[10,20,30,40,50];
for(let value of arr)
{
    console.log(value);
}
    */

//also string value

/*let str="my name is shakti kumar sah";
for(let v of str){
    console.log(v);
}
*/

//note:dont use for of loop in object.
/*let user={
    name:"shakti",
    age:21,
    gender:"male"
}*/

// for(let val of user){
//     console.log(val);   //TypeError: user is not iterable:that is, you can access its elements one by one.
// }


//but if we want to print the value..then apply ...but for loop not use in obj
/*for(let value of Object.keys(user)){
console.log(value,user[value]);
}*/


//forEach:no return

/*let arr1=[10,20,30,40,50];
arr.forEach(function(num){     //call back function
    console.log(num);
})*/

//or we can use arrow function
/*let arr2=[10,20,30,59,50];
//single argument:num
//second argument:index
//third argunment:array
//only three argunment we can pass
arr.forEach((num,index)=>{
    a[index]=num*2;
    console.log(num,index)});
    
*/

    //filter
    /*let arr2=[11,24,30,53,55];
   const result= arr2.filter((num)=>num%2==0);   //only gives even number
         console.log(result);

*/

//one more example
/*const students=[
    {name:"shakti",age:21,marks:40},
    {name:"arjun",age:21,marks:80},
    {name:"an",age:21,marks:48},
    {name:"niki",age:22,marks:89},
    {name:"pa",age:20,marks:99},
]
const result=students.filter(({marks})=>marks>50);
console.log(result);
*/

//map:map() is used to create a new array by applying a function to each element of an existing array.
//note:in filter we can only filter the value..but in map we modify the value.
/*const arr=[1,3,6,8]
const result=arr.map((num)=> num*num);
console.log(result);*/

//square of even number
let arr=[6,2,56,79,2,1,13];
const result=arr.filter((num)=>num%2==0).map((num)=>num*num);
console.log(result);