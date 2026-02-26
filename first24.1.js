
const original_answer=["sachin tendulkar","West indies","Sachine tendulkar","237"];

const form =  document.querySelector("form");
form.addEventListener('submit',(event)=>{
    event.preventDefault();
    const data=new FormData(form);
    
    const answer=Array.from(data.values());
    

    let result=0;
    for(let i=0;i<answer.length;i++){
        if(answer[i]===original_answer[i])
        result++;
    }


    const out=document.getElementById('out');
    out.innerText=`${result} out of 4 is correct.`
    
    document.getElementById('container').append(out);

})