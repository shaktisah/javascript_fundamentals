//string in js

let str1="hello";
let str2 ='kaiso hoo';
let str3=`shakti`;
console.log(str1,str2,str3);

let price=90;
console.log(`price of the tomoto :${price}`);
 
//string concatenation
let s1="hello";
let s2=" abhi";
console.log(s1+s2);
console.log(s1.length);

//"hello coder army"
console.log(`"hello coder army"`);
console.log("`hello coder army`");

 let message=(`my name is shakti kumar sah.\n i am from nepal`);
 console.log(message);

 //escape character /
 let comment=(`my name is shakti kumar sah.\\n i am from nepal`);//using /
 console.log(comment);


 console.log("revision");
 //character;
 let s5="shakti";
 console.log(s5[2]);
 console.log(s5.charAt(3));
 console.log(s5.toUpperCase());
 

 let hero="hello coders army";
 console.log(hero.indexOf("coders"));
 console.log(hero.lastIndexOf("army"));
 console.log(hero.includes("coder"));
 console.log(hero.indexOf("Hello"));


 let newstring="hellodon the jone";
 console.log(newstring.slice(2,4));
 console.log(newstring.substring(0,5));

 //replacing content
 console.log("sak");
 let str10="hello ji kaisoo hoo ji";
 console.log(str10.replace("hello","shakti"));
 console.log(str10.replaceAll("ji","money"));

 //spilliting string

 let str11="money! honey! bibek! wife";
 console.log(str11.split("! "));

 let str12="code coder coders";
 console.log(str12);
 console.log(str12.trim("code"));
 console.log(str12.trim().length);