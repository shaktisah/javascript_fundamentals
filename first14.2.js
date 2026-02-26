//for in loop:array ka sath nahi lete

let arr=[10,20,30,40];
arr.name="shakti";
arr.age=21

for(let key in arr){
    console.log(key);    //also print name,age as index...that why we dont use (for in key) in array.
}



//defineproperties
let obj={};
Object.defineProperties(obj,'name',{
    WritableStream:
})