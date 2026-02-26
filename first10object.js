//how to create an object

const obj = {
    name:"shakti kumar sah",
    account_balance:4.69,
    gender:"male",    //in backend,name,account_balance,gender....always store in string formate ..."name","account_balance","gender".
    Age:21,
    0:20,  //0 also consider as string
    1:34,
    2:50,
    undefine:59,  //take as string..undefine,null
    null:34
}
console.log(obj);
console.log(obj.Age);
console.log(obj.name);
console.log(obj["gender"]);//another method to excess
console.log(obj["account_balance"]);//always in square formate
console.log(obj["0"]);
console.log(obj);
console.log(obj[1]);
console.log(obj[2]); //also accept ,automatically convert into string


//another
const insta={        
    "user name":"shakti871",  //how to excess this string
    "password":"shakti95y48",
}
console.log(insta["user name"]);  //alway in square bracket


const arr=[20,50];
console.log(arr[0],obj[0]);





//another method to create object

const person = new Object();
//property add
person.name="shakti";
person.age=21;
person.gender="male";
person.address="pheta";
console.log(person);
//delete
delete person.address;
console.log(person);
//modify or update
 person.name="kumar";
 console.log(person);


 //third method
 class people{
    constructor(name,age,gender){
        this.name=name;
        this.age=age;
        this.gender=gender;
    }
 }
 let per1 =new people("abhi",21,"male");
 let per2=new people("shakti",21,"male");
 console.log(per1,per2);
