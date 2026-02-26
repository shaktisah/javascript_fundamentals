//destructuring of an object.
let obj={
    name:"shakti",
    age:21,
    balance:0,
    money:1
}

//const {name,age}=obj;
//console.log(name,age);  // get individually

//we can also doo.
// const {name:full_name,age:umeer}=obj;  //if u want to change
// console.log(full_name,umeer);

// const {name,age,...obj1}=obj;  //...obj makes separate object.
// console.log(name,age);
// console.log(obj1);  

//deconstruction in array
// const arr=[3,4,5,6,7,8,];
//const[first,second,third]=arr;

// const[first,second,...third]=arr;
// console.log(first,second,third);


//destructuring of nested obj

const obj2={
    name:"shakti",
    age:21,
    gender:"male",
    arr:[90,78,65,34],
    address:{
        city:"birgunj",
        pincode:751024,
        state:"madhesh province"
    }
};
//const {address:{state,city}}=obj2;
//console.log(state,city);
const {arr:[first]}=obj2;
console.log(first);
