//call back function

function name(fun){
    console.log("hello ,i am shakti kumar sah");
    fun();
}

function greet(){
    console.log("i am from bhu");
}

name(greet);  // pass reference  //call back function


//real usecase 
//suppose we want to change something in every five second then we use
/*function fetchData(){
    console.log("i am fetching data");
}

setInterval(fetchData,5000);  //time in milli second,every five second its execute automatically
*/