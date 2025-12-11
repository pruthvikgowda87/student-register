function AddStudent() {
    let input=document.querySelector('#input');
    let name=input.value.trim();
  
    let li=document.createElement('li');
    
    let spam=document.createdElements('span');
    spam.innerText = name;
    let del=document.createdElements('button');
    del.innerText='DEL';
    del.onclick=function(){
        li.remove();
    }
    li.appendChild(span);
    li.appendChild(del)
    document.querySelector('#list').appendChild(li);
    input.value='';
}