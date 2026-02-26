//call back hell

//call back function
/*function fetchdata(callback){
    console.log("fetching the user data");

    setTimeout(()=>{
console.log("data fetch sucessfully");
const name="anoconda";
     callback(name);
    },2000);
}

function animal(name){
     console.log(`hello, ${name} from bihar`);
}


function greet(name){
    console.log(`hello, ${name} from nepal`);
}
fetchdata(greet);
fetchdata(animal);
*/



function  fetchdata(callback){
    console.log("fetching user data");

    setTimeout(()=>{
console.log("user data  fetch sucessfully");
          const obj={
            name:"shakti sah",
            age:21,
            gender:"male"
        }

        callback(obj);
        
    },2000);
}


function greet(obj){
    console.log(`hello, ${obj.name}`);
}

function printAge(obj){
    console.log(`Age is ${obj.age}.`);
}

//fetchdata(greet);
fetchdata(printAge);