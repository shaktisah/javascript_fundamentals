//Arrow function
// const fun=()=>{
//     console.log("hello shakti");
// }
// fun();


//sum 
// const sum=(number1,number2)=> number1+number2;
// console.log(sum(3,4));

//cube(function)
//     const cube=number=>number*number*number;  //if there is single parameter,then remove ()
// console.log(cube(6));


//suppose i want to add ten number..then we have to pass ten argunment ...to avoid this we use "rest operator"(...)
const  sum=function(...number){
console.log(number);
}
sum(3,4);
sum(7,6,78,3);


//obj
const obj={
    name:"shakti",
    age:21,
    account:3546,
    balance:35
}

 //function fun(obj1){
 //console.log(obj1.name,obj1.balance);
// }

function fun({name,balance}){
    console.log(name,balance);
 }
fun(obj);
