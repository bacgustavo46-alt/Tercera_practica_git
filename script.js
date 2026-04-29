let suma=document.getElementById("suma")
let resta=document.getElementById("resta")
let hola=document.getElementById("hola")
let contador=0;
suma.addEventListener("click",mas)
function mas(){
    hola.textContent=contador++;
}
resta.addEventListener("click", menos)
function menos(){
    hola.textContent=contador--;
}