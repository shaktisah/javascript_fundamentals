let num=356;
let num1 =new Number(356);
console.log(num1);
console.log (typeof num1);
let num2=new Number(356);
console.log(num2);
console.log(num2==num);
console.log(num1==num2);



let num4=4567.98
console.log(num4.toFixed(4));
console.log(num4.toPrecision(7))
console.log(num4.toExponential(4));
console.log(typeof num4.toString());

//math 
console.log(Math.E);
console.log(Math.LN10);
console.log(Math.PI);

//floor and ceil
let num0=45.6;
console.log(Math.floor(num0));//give the lower value
console.log(Math.ceil(num0));//give the upper value

console.log(Math.floor(Math.random()*10));  //0<=value<=1   0-9   //give different value 

//1 -10 generatehaa 
console.log(Math.floor(Math.random()*10)+1); 
//11-20 generate
console.log(Math.floor(Math.random()*10)+11); 

//console.log(math.floor(math.random()*(max-min+1)+min))

//50-60
console.log(Math.floor(Math.random()*(60-50+1)+50));
console.log(Math.floor(Math.random()*(6-1+1)+1));



