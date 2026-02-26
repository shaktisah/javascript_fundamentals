// form.addEventListener('submit',(event)=>{
//     console.log(event.target.value);
//     //console.log("single click");
// })


//how to achuive form value.
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
    event.preventDefault();   // avoid page refresh.

    //suppose in form there is 100  input field...then we write same thing 100 times to come out from this we use "formdata".

   /* const first = document.getElementById("first");
    console.log(first.value);

    const second = document.getElementById("second");
    console.log(second.value);

     const third= document.getElementById("third");
    console.log(third.value);*/

    //formdata.
    const data=new FormData(form);  //we can say its is object ,api.

     // console.log(Array.from(data.keys()));
    // console.log(Array.from(data.values()));

    //also use for loop.
    // for(let key of data.keys())
    // console.log(key);


    for(let key of data.entries())   //give the key and values.
    console.log(key);       


    // console.log(Array.from(data.keys()));
    // console.log(Array.from(data.values()));
});
