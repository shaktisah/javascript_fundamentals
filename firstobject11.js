//shallow copy
const obj={
    a:1,
    b:2
}
 let obj1=obj;  //shallow copy.....copy by reference
 obj1.a=10;
 console.log(obj1,obj);   //point the same reference

 //deep copy
 let obj3=structuredClone(obj);
 obj3.a=20;
 console.log(obj3,obj);  //point the diffrenet reference