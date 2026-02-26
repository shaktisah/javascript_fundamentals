//prototype

//What is Prototype?
//ans:In JavaScript, every function automatically gets a property called prototype.

let user1={
    name:"shakti",
    age:21
}

let user2={
    amount:89,
    money:897
}

user2.__proto__=user1;  //user2 inherite the property of user1
console.log(user2.name);

//
let arr=[10,20,30];
console.log(arr.__proto__==Array.prototype);  //true
console.log(arr.__proto__.__proto__==Object.prototype); //true
console.log(arr.__proto__.__proto__.__proto__==null);  //true