// PlayerOne Data 
let randomOne = Math.floor(Math.random() * (6) + 1);
let randomDiceImageOne =  "dice"+randomOne+".png";
imgOne = document.getElementById("imgOne");
imgOne.setAttribute("src",randomDiceImageOne);
// PlayerTwo Data
let randomTwo = Math.floor(Math.random() * (6) + 1);
let randomDiceImageTwo =  "dice"+randomTwo+".png";
imgTwo = document.getElementById("imgTwo");
imgTwo.setAttribute("src",randomDiceImageTwo);

//Winner Text 
let text = document.getElementById("winner");

//Winner Annoucement 
if(randomOne>randomTwo){
    text.innerText = "Player 1 Won the Game";
}else if(randomTwo > randomOne){
    text.innerText = "Player 2 Won the Game";
}else{
    text.innerText = "Game Draw";
}