//js code execution

/*console.log(x);
var x=10;  //answer:undefine
*/


/*console.log(x);
let x=10;   //error:Cannot access 'x' before initialization.
*/

/*console.log(b);
let x=10;   //error:b is not defined
*/

/*var x=10;
let y=20;
console.log(x);
console.log(y);




/*What is Hoisting?
Hoisting means that JavaScript moves all variable and function declarations to the top of their scope before code execution.
*/

//what happen internally.
/*var a;        // hoisted
console.log(a); // undefined
a = 10;
*/

//function hoisting
sayHello(); 

function sayHello() {
  console.log("Hello Shakti");
}


//let take another function
meet();     //not works

let meet=function(){
    console.log("hello world");
}