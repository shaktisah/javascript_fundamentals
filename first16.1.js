//set:a set in javascript is the collection of unique value.it allow you to store value without duplication,which make it different from array.


// const set = new Set([10,20,30,40,50,10,20]);
// console.log(typeof set);


/*const set1=new Set();
set1.add(4);
set1.add(5);
set1.add("shakti");
set1.add("sah");
set1.delete(5);
console.log(set1.size);
*/

//where its is use
//instagram userid

/*const user_id=new Set(["shakti_871","abhi_456","an_97453","bibekboka_98346"]);
let new_user="shakti_871";  //some user want to create new id ....but the is is alraedy present..
console.log(user_id.has(new_user));   //the value is true ..user cant create the new_user id as "shakti_871 because it is already present."
*/


//convert array into set then again in array
let arr=[10,20,30,20,10];
const set=new Set(arr);
arr=[...set];
console.log(arr);

//union operation

let set1=new Set([10,20,30,40,50]);
let set2=new Set([60,70,50,40]);
let set3=new Set([...set1,...set2]);
console.log(set3);

//intersection
let set4=new Set([10,20,30,40,50]);
let set5=new Set([60,70,50,40]);
const result=new Set([...set4].filter((num)=>set5.has(num)));
console.log(result);

//set:iterate is possible in set
//for of
for(let value of set4)
console.log(value);