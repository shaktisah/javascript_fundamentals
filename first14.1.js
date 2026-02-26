/*let obj={};
obj.name="shakti";
//key value writable,enumerable,configurable.
console.log(Object.getOwnPropertyDescriptor(obj,'name'));
//note:if writeable value is true:we can change the obj.name="mohit"...if writable is false then we cant change the value of obj.name.
*/
//by default all writable,enumerable,configurable is true.


//configurable:if configurable value is true...we change the value of writeable,enumerable.if false the cant change .
/*let obj={};

Object.defineProperty(obj,'name',{
    value:"an",
    writable:true,
    enumerable:true,
    configurable:false, //cannot change the value of writeable,enumerable.
})
obj.name="shakti"; //not change because of writeable is false.if writeable is true then its will be change.
console.log(obj);
*/


/*let obj1={
    name:"shakti",
    age:21,
    amount:980,
    account_number:794594   //account number should not change in real world 
}
Object.defineProperty(obj1,'account_number',{
    writable:false                             //account_number should not be change if  writeable is false.
    })

    obj1.account_number=20004;
    console.log(obj1.account_number);  //account_number not change

    */


    //enumerable
   /* const customer={
        name:"shakti",
        age:21,
        account_number:123,
        balance:20000,
    }

    let customer2=Object.create(customer);
    customer2.city="kalaiya";
    customer2.place="delhi";    //inherit properties also

Object.defineProperty(customer,"name",{
    enumerable:false,                  //only display those key whose enumerable value is true.
})

    for(let key in customer2)
        console.log(key);
    */

let customer={
    name:"shakti",
    age:21,
    amoutm:675,
    account_blalance:6578694,
};
Object.defineProperty(customer,"name",{
    enumerable:false,
})

for(let key in customer) 
console.log(key);
console.log(Object.getOwnPropertyDescriptor(Object.prototype,'toString'));