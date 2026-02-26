//array

const arr=[7,9,7,9,6,"shakti",true];
console.log(arr.length);  //lenght
console.log(arr);
console.log(arr[3]);
console.log(arr.at(-2));// same work, finding index value,....its also accept negative index
//negative start from last index

const newarr=structuredClone(arr);
console.log(newarr==arr);

//push
const arr1=[7,9,7,9,6,"shakti",true];
arr1.push(40);                  //add element in last
arr1.push("shakti kumar sah");
arr1.push(false);
console.log(arr1);

//pop
const arr2=[7,9,7,9,6,"shakti",true,40];  //remove element in last
arr2.pop(40);
console.log(arr2);

//unshift:ass element in first
const arr3=[7,9,0,7,6,"shaktu",true];
arr3.unshift("kumar");
    arr3.unshift(20);
    console.log(arr3);

    //shift:delete from first index.
    const arr4=[7,9,0,7,6,"shaktu",true];
 arr4.shift(7);
    console.log(arr4);

    //delete operation
    const arr5=[5,6,8,8,"shakti","ravy",4];
    // delete arr5[5];
    console.log(arr5);
    console.log(arr5.indexOf("shakti"));
    console.log(arr5.lastIndexOf(8));
    console.log(arr5.includes(3));

    //slice
    console.log(arr5.slice(2,5));

    //splice
    console.log(arr5.splice(2,5))  //5 indicate the how many value u want from array.


    const arr6=[2,4,5,6,8,8,2,4];
    //splice(starting_index,total_element_delete,add value)
    arr6.splice(2,3,"shakti","kumar","sah","ravy");
    console.log(arr6);

    //string
    console.log(arr6.toString());
    console.log(arr6.join("*"));

    //concat
    let s1=[2,3,4,6,7,8];
    let s2=[4,6,7,8,9,10];
    let s4=[4,6,7,8,9];
    let s3=s1.concat(s2,s4);
    console.log(s3);

    s1.push(s4);
    console.log(s1);//2D array



