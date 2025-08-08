//Event Handling 

// let PhlaButton = document.querySelector("#PhlaButton");
// PhlaButton.onclick = (gpt) =>{
  
//     console.log(gpt);
//     console.log(gpt.type);
//     console.log(gpt.target);
//     console.log(gpt.timestamp);
// }

// let Diva = document.querySelector("#Diva");
// Diva.onmouseover = ()=>{
//     alert('hhhhhhhhheeeeeeeeeee');
// }



// Event listener

let PhlaButton = document.querySelector("#PhlaButton");



 const handler2 =() =>{
    console.log('button clicked - handler 2');
};
   PhlaButton.addEventListener("click",handler2);

PhlaButton.addEventListener("click", () =>{
    console.log('button clicked - handler 1 ');
});
// PhlaButton.removeEventListener("click",handler2);