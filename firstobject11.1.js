//nested object
const user={
    name:"shakti",
    age:21,
    Address:{
        pincode:98765,
        city:"bara"
    }
}
// console.log(user);
// console.log(user.Address);
// console.log(user.Address.pincode);
// console.log(user.Address.city);

//copy address
const user2=Object.assign({},user);
console.log(user2);
user2.Address.pincode=764393;     //in nested object :shallow copy  created
console.log(user2);
console.log(user.Address.pincode);  //user pincode changed..only happen in nested loop
console.log(user.name);  //here will be no change in "name"..beacause of no nested loop
