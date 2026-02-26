//this key
/*In JavaScript, this refers to the object that is currently executing the code.
But — the value of this changes depending on how a function is called.*/

//Global context (OUTside any function)
//IN browsers:window
//in node.js:module's export object


/*let a=10;   // part of global scope not global object.
const b=20;  // part of global scope not global object.
var c=30;  //part of global object
*/
//console.log(this.c);


//2.Inside  a function
// i.(non-strict mode)
//when this is used inside a regular function,it refers to the global object.
//ii.strict  mode
//this will be undefined inside function.

/*function greet(){
    console.log(this);
}
greet();
*/



//strict
/*The line "use strict" enables strict mode in JavaScript.
In strict mode, you must declare all variables using let, const, or var.*/

// "use strict";
//  a = 10;
// console.log(a);


/*In non-strict mode, when you assign a value to a variable without declaring it using var, let, or const,
JavaScript automatically creates a global variable.*/

// a=10;
// console.log(a);


/*const obj={
    name:"shakti sah",
    age:20,
    greet:function(){
        console.log(this);
    }
}
obj.greet();
*/


//arrow function:dont have their own this.
//instead,they inherit this from the surrounding(lexical) scope.

/*let obj={
    name:"shakti",
    roll:855,
    greet:()=>{                  
        console.log(this);   //inherit the property from global scope..
    }
}
obj.greet();*/


/*let obj={
name:"shakti",
roll:855,
greet:function(){
    let ab=()=>{
        console.log(this);   //point to the object  //inherit from surrounding.
    }
    ab();
}
}
obj.greet();
*/

//inside  a constructor  or class.
//in constructor  and classses,this refers to the instanceof the object  created.
class person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
}
let a= new person("shakti",21);
console.log(a);