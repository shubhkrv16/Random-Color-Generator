let bt=document.querySelector("#btn");

let h1=document.querySelector("h1");
let d1=document.querySelector("#d1");
function randomcolor(){
    let r=Math.floor(Math.random()*256);
    let g=Math.floor(Math.random()*256);
    let b=Math.floor(Math.random()*256);
    let color=`rgb(${r},${g},${b})`;
    d1.style.backgroundColor=color;
    h1.innerText=color;
    h1.style.color=color;
    bt.style.backgroundColor=color;

}

bt.addEventListener("click",randomcolor);
