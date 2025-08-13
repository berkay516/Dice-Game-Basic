
var user1=prompt("kullanıcı 1: ");
var user2=prompt("kullanıcı 2: ");

let liste=[1,2,3,4,5,6];
let selector=Math.floor(Math.random()*6+1);
let selector2=Math.floor(Math.random()*6+1);

document.querySelector(".dice").setAttribute("src",`${selector}.png`);

document.querySelector(".dice2").setAttribute("src",`${selector2}.png`);

if(selector>selector2){
  document.querySelector("h2").innerHTML=`winner is ${user1}`;
}
else if(selector===selector2){
   document.querySelector("h2").innerHTML="draw";
}
   
else{
   document.querySelector("h2").innerHTML=`winner is ${user2}`;
}
