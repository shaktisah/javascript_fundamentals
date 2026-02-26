



const questionBank = [
  {
    question: "JavaScript is a ______ language.",
    options: ["Compiled", "Interpreted", "Assembly", "Machine"],
    answer: "Interpreted"
  },
  {
    question: "Which tag is used to include JavaScript in HTML?",
    options: ["<js>", "<javascript>", "<script>", "<code>"],
    answer: "<script>"
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["<!-- -->", "/* */", "#", "//"],
    answer: "//"
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "let", "const", "All of the above"],
    answer: "All of the above"
  },
  {
    question: "JavaScript is mainly used for?",
    options: ["Styling web pages", "Database management", "Adding interactivity", "Server configuration"],
    answer: "Adding interactivity"
  },
  {
    question: "Which function displays a message box?",
    options: ["msg()", "alert()", "message()", "popup()"],
    answer: "alert()"
  },
  {
    question: "Which operator checks value and type?",
    options: ["==", "=", "===", "!="],
    answer: "==="
  },
  {
    question: "What is the result of typeof null?",
    options: ["null", "object", "undefined", "number"],
    answer: "object"
  },
  {
    question: "Which loop runs at least once?",
    options: ["for", "while", "do-while", "foreach"],
    answer: "do-while"
  },
  {
    question: "How is an array written in JavaScript?",
    options: ["{1,2,3}", "(1,2,3)", "[1,2,3]", "<1,2,3>"],
    answer: "[1,2,3]"
  },
  {
    question: "Which function converts string to integer?",
    options: ["parseInt()", "parseFloat()", "Number()", "String()"],
    answer: "parseInt()"
  },
  {
    question: "Which event occurs when a button is clicked?",
    options: ["onmouseover", "onload", "onclick", "onsubmit"],
    answer: "onclick"
  },
  {
    question: "JavaScript is a _____ side scripting language.",
    options: ["Server", "Client", "Both", "None"],
    answer: "Client"
  },
  {
    question: "Which keyword is used to define a function?",
    options: ["def", "function", "method", "fun"],
    answer: "function"
  },
  {
    question: "Which method writes output to the browser?",
    options: ["console.log()", "document.write()", "print()", "output()"],
    answer: "document.write()"
  },
  {
    question: "What is the default value of an uninitialized variable?",
    options: ["0", "null", "undefined", "NaN"],
    answer: "undefined"
  },
  {
    question: "Which operator represents logical AND?",
    options: ["&", "&&", "|", "||"],
    answer: "&&"
  },
  {
    question: "Which object is used for date and time?",
    options: ["Time", "Date", "Calendar", "Clock"],
    answer: "Date"
  },
  {
    question: "Which method removes the last element of an array?",
    options: ["pop()", "push()", "shift()", "unshift()"],
    answer: "pop()"
  },
  {
    question: "Which keyword exits a loop immediately?",
    options: ["stop", "exit", "break", "continue"],
    answer: "break"
  }
];



function randomquestion(){


//set is used for small data size ..if the data size is large then u use sort function.time complexity:o(n);
   /* const data=new Set();   //set chose all unique question not repated.
   
    while(data.size!=5){
const index= Math.floor(Math.random()*20);
data.add(questionBank[index]);
    }

    //convert set into array.
return [...data];*/


//using sort for above case.time complexity :nlog(n);
/*questionBank.sort(()=>Math.random()-0.5);
  return questionBank.slice(0,5);*/




  //another best algorithm :fisher along with time complexity o(n) exactly.
   const temp = [...questionBank]; // copy original
  let length = temp.length;
  const arr = [];

  for (let i = 0; i < 5; i++) {
    const index = Math.floor(Math.random() * length);

    arr.push(temp[index]);

    //  swap inside SAME array
    [temp[index], temp[length - 1]] = [temp[length - 1], temp[index]];
    length--;
  }

  return arr;
}





//select the  form and insert all the element into it.
const form=document.querySelector('form');
const problem=randomquestion();
const original_answer={};


problem.forEach((obj,index)=>{      //index :for question numering..like Q1,2,3,

  original_answer[`q${index+1}`]=obj['answer'];  // to store the answer:(key:value pair)

    const div_element=document.createElement('div');
div_element.className='question';

const paragraph = document.createElement('p');
paragraph.textContent=  `${index+1}.${obj.question}`;   //index for question numering..like Q1,2,3,
div_element.appendChild(paragraph);    //apend to the question



//create four option
obj['options'].forEach((data1)=>{
 const label= document.createElement('label');
   const input=document.createElement('input');
   input.type='radio';
   input.name=`q${index+1}`;        //index for question numering..like Q1,2,3,
   input.value=data1;       // ["Compiled", "Interpreted", "Assembly", "Machine"]  call one by one\

   label.appendChild(input);  //put input inside the label.

  label.appendChild(document.createTextNode(data1));
  div_element.appendChild(label);
  div_element.appendChild(document.createElement('br'));

})
form.appendChild(div_element);






})

  const button=document.createElement('button');
  button.type='submit';
  button.textContent='Submit';

  form.appendChild(button);




  //sumbit form
  


form.addEventListener('submit',(event)=>{
    event.preventDefault();
    const data=new FormData(form);
    
    const answer=Array.from(data.values());
    

    let result=0;
    for (let [key, value] of data.entries()) {
    if (value === original_answer[key]) {
        result++;
    }
}



    const out=document.getElementById('out');
    out.innerText=`${result} out of 5 is correct.`
    
    

})


