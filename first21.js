//create element by the help of javascript.

 /*const element=document.createElement('li')
 element.innerHTML="typescript";
const parent=document.getElementById('root');
parent.appendChild(element);*/



/*function attacthed(content){
const element=document.createElement('li')
element.innerHTML=content;

const element1=document.createElement('li')
element1.innerHTML=content+ "v2.o";

const parent=document.getElementById('root');
//parent.appendChild(element);
parent.append(element1,"hellocoder",element1) //u can pass multiple statement.
};

attacthed("ts");
attacthed("hmm")
attacthed("qsrt")*/


//create text nodenode

/*const shak = document.createTextNode("shakti kumar sah");

const parent=document.getElementById('root');
parent.append(shak);*/


//create by attribute node.

//access to fisrt element
/*const element= document.createAttribute("id");
element.value="first";
const curr_list=document.querySelector("li") //take first list in overall list.
curr_list.setAttributeNode(element);
*/

//access to second element
/*const parent=document.getElementById("root");
parent.children[1].setAttributeNode(element);*/


//access attribute of a element

/*const element=document.getElementById('root')
//console.log(element.getAttribute('class'));
element.setAttribute("customer","20");
element.setAttribute("shakti","21");
element.removeAttribute("customer","20");*/



//add node to the dom
/*const parent=document.getElementById('root');

const element = document.createElement('li');
element.innerHTML="tsl";
//parent.prepend(element); //first
//parent.append(element); //add in last

const child1=parent.children[1];
//parent.insertBefore(element,child1);
parent.replaceChild(element,child1);*/



// const parent=document.getElementById('root');
// element.innerHTML += "<li>TS</li>";




//using insertAdjacementHTML() and  insertAdjacementelement(). 

/*const parent = document.getElementById('root');

const element = document.createElement("div");
element.innerHTML = "shakti kumar sah";

//parent.insertAdjacentElement("beforebegin", element);
//parent.insertAdjacentElement("afterend", element);
//parent.insertAdjacentElement("afterbegin", element);
parent.insertAdjacentElement("afterend", element);
*/

//deleting node or element.
document.querySelector('li').remove();

