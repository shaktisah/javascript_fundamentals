const d=new Date();  //milisecond
console.log(typeof d);
console.log(d);
console.log(d.toDateString());
console.log(d.toString());
console.log(d.toISOString()); 
console.log(d.getDate());
console.log(d.getDay());  //sun:0,mon:1,tue:3.......
console.log(d.getMonth());
console.log(d.getFullYear());
console.log(d.getTime());  //in milisecond

//another to get time in  milisecond
 const now=Date.now();
 console.log(now);

 console.log("new");


 //string
 const d1=new Date("2022-10-24");//follow normal one..
console.log(d1.toDateString());

//number form

//note:
//number:0 base start ho gaa
//string:1 base start ho gaa

const d2=new Date(2024,4,24,10,45,34,243);   //output:2024-05-23T18:30:00.000Z   //here month and date is change because its follow index from zero.
//format:year/date/month/hours/min/sec/milisec
console.log(d2);


console.log("another method");

const d3=new Date();
d3.setMonth(4);   //4 means its take 0 indexing
d3.setDate(34);
d3.setFullYear(2025);
console.log(d3);
console.log(d3.toDateString());