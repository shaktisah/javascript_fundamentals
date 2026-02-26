//date calculation

// const date1=new Date();
// const date2=new Date("2025-04-21");
// console.log(date2-date1);//in mili second


//countdown timer

//days,hours,mins,sec

const date1 = new Date();
const date2 = new Date("2028-07-14T00:00:00");
const date=date2-date1;
const days = Math.floor(date/(1000*60*60*24));
const hour=Math.floor((date/(1000*60*60))%24);
const min=Math.floor((date/(1000*60))%60);
const sec=Math.floor((date/(1000))%60);
console.log(`olympices Countdowntime: days:${days} hour:${hour} min:${min} sec:${sec}`);