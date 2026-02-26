/*const red=document.getElementById('red');
const blue=document.getElementById('blue');
const green=document.getElementById('green');
const yellow=document.getElementById('yellow');
const pink=document.getElementById('pink');

const body= document.body;

red.addEventListener('click',()=>{
    body.style.backgroundColor='red';
});


blue.addEventListener('click',()=>{
    body.style.backgroundColor='blue';
});

green.addEventListener('click',()=>{
    body.style.backgroundColor='green';
});

yellow.addEventListener('click',()=>{
    body.style.backgroundColor='yellow';
});

pink.addEventListener('click',()=>{
    body.style.backgroundColor='pink';
});*/




//another :optimal

 /*const buttons=document.querySelectorAll('button');
 const body=document.body;
//  console.log(buttons);
buttons.forEach((button)=>{
    button.addEventListener('click',()=>{   //if we use more eventlistner then memory will be full and its effecv the performance.//to make its faster we use eventbubbling and eventcaputering.
        body.style.backgroundColor=button.id;

    });
})*/


//same with using event bubbling

const root=document.getElementById('root');
root.addEventListener('click',(event)=>{
    document.body.style.background=event.target.id;
    console.log(event.target.id);

})