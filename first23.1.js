const grandfather=document.getElementById('grandfather');
const father=document.getElementById('father');
const child=document.getElementById('child');

//eventbubbling and eventcapturing

/*child.addEventListener('click',()=>{
     console.log('child clicked');       //by default always eventbubbling.
},false)  //false means eventbubbling 


father.addEventListener('click',()=>{
     console.log('father clicked');       //by default always eventbubbling.
},false) 


grandfather.addEventListener('click',()=>{
     console.log('grandfatehr clicked');       //by default always eventbubbling.
},false) */


child.addEventListener('click',()=>{
     console.log('child clicked');       
},true)  //true means eventcapturing


father.addEventListener('click',()=>{
     console.log('father clicked');       
},true) 


grandfather.addEventListener('click',()=>{
     console.log('grandfatehr clicked');       
},true) 