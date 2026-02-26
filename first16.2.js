//map
//In JavaScript, a Map is a built-in object that stores data in the form of key–value pairs, where both keys and values can be of any type.

//It remembers the insertion order of keys and allows you to efficiently add, retrieve, update, and delete entries using methods like set(), get(), has(), and delete().
//key should be unique.

/*const map1=new Map();
map1.set(3,67);  //(key,value)
map1.set("rohit",46);
map1.set(20,"shakti");
//map1.set(20,"an");   //value ko update kara gaaa ...that why key should be unique.
map1.delete(3);
map1.has("rohit");

//console.log(map1);
map1.clear();
console.log(map1);
*/

const map1 = new Map([
    [4,"rohit"],
    [56,"shakti"],
    ["an",67],
    [78,89]
]);

// console.log(map1);
for(let [key,value] of map1)
    console.log(key,value);