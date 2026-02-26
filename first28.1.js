//call back hell:Callback Hell happens when many callbacks are nested inside each other.

function orderplace(callback){
    console.log("Talking with domino's.");

    setTimeout(()=>{
        console.log("order place sucessfully.");
        callback();   //this call the preparingOrder.
    },2000); 
}

function preparingOrder(callback){
    console.log("pizza prepration started.....");

    setTimeout(()=>{
        console.log("pizza prepration is done.");
        callback();  //this call the pickorder.
    },5000); 
}


function pickOrder(callback){
  console.log("delevery boy reached at the resturent to pick your order.");

  setTimeout(()=>{
        console.log("delevery boy pick your order.");
        callback();    //this call the deleverOrder.
    },3000); 
}


function deleverOrder(){
    console.log("order is on the way.");

    setTimeout(()=>{
        console.log("order delevered sucessfully.");
    },3000); 
}


//this is called ( call back hell )
orderplace(()=>{
    preparingOrder(()=>{
        pickOrder(()=>{
            deleverOrder();
        })
    });
});
