//advance loop

//for in loop

let obj={
    name:"shakti",
    age:21,
    gender:"male",
    balance:500
}
//for in loop:  i can iterate over keys in an object.
/*for(let i in obj){
    console.log(i,obj[i]);
}*/


let obj2=Object.create(obj)  //prototype
    obj2.money=243,
    obj2.id="shkati";

    console.log(Object.keys(obj2));   //only access there own properties obj2 key
    for(let key in obj2){   //inherites the properties of obj.
      console.log(key);
    }
