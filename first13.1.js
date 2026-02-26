//scope
//global scope,local scope(functional scope),block scope


//global scope:if we declear clearly then its is called global scope.anyone can access global scope.
/*let a=10;
var b=20;
const c=30;
console.log(a);
console.log(b);
console.log(c);*/

//local scope:only access inside function .

/*function greet(){
let a=1;
var b=2;
const c=3;
console.log(a);
console.log(b);
console.log(c);
};

greet();*/

//var:cant follow block scope


//why we not use var because of

/*for(var i=0;i<=5;i++){
    //console.log(i);  
}
console.log(i);    //access inside the block and also outside of block.that why we cant use var.
*/


//this can be allow because of global and local space.
//example of block scope
/*let amount=20; //global scope
if(true){
    let amount=30; //local scope
    console.log(amount);                              //note:same name variable:only one in local scope and only one in global scope should be allow
}
//let amount=20;  //not allow because of double global scope

*/
//function...
/*greet();  //function can pass here
function greet(){
    console.log("hello greet");
}*/


//another method
//meet();   //not allowed in this function method
/*const meet =function(){
    console.log("hello meet");
}
meet();*/


//while loop

/*let i=0;
while(i<6){
    console.log(i);
    i++;
}*/


//do-while loop
/*let i=1;

do{
    console.log("number:",i);
    i++;
}while(i<10);*/

//array print;

/*let array=[10,20,30,40,50];
for(let i=0;i<=array.length;i++){
    console.log(array[i]);
}*/

let obj={
    name:"shakti",
    city:"birgunj",
    balance:420
};

const keys=Object.keys(obj);
for(let i=0;i<keys.length;i++){
    //console.log(obj[keys[i]]);  //its give the value
     console.log(keys[i]);    //its give the keys  
}