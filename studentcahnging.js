function changing() {
    let r=Math.random()*255;
    let g=Math.random()*255;
    let s=Math.random()*255;
    let body_bg=document.querySelector('body');
    body_bg.style.cssText=`background-color :rgb(${r},${g},${b})`
    let h2_bg=document.querySelector('h2')
    h2_bg.innerHTML='rgb(${r},${g},${b})'
}
let mode=document.querySelector('mode')
let body=document.querySelector('body')
let promote='light';
mode.addEventListener('click',{}>{
    if(premode='light'){
        premode='dark';
        body.classList.add('dark');
        body.classList.remove('light');
    }else
}