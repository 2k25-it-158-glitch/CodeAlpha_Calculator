const screen = document.getElementById("screen");
const buttons = document.querySelectorAll("button");
buttons.forEach(button => {
button.addEventListener("click", () => {
const buttonText = button.innerText;
if (buttonText === "C") {
screen.value = "";
 } 
 else if(buttonText==="Del"){
screen.value= screen.value.slice(0,-1);
 }
 else if (buttonText === "=") {
   try{
    screen.value = eval(screen.value);
   } catch(error){
    screen.value ="Error,Please use one operation at time";
   }
 } 
 else {
 screen.value += buttonText;}
});
});