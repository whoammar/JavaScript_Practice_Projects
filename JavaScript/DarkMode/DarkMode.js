let BtnMode = document.querySelector("#BtnMode");
let currentMode = "light";
let body = document.querySelector("body");

BtnMode.addEventListener("click" ,()=> {
if(currentMode == "light"){
    currentMode = "dark";
    body.classList.add("dark");
    body.classList.remove("light");
}else{
    currentMode = "light";
     body.classList.add("light");
     body.classList.remove("dark");
}
console.log(currentMode);
});

//Print time on screeen 
let btnTime = document.getElementById("btnTime");
let pTime = document.getElementById("pTime");

btnTime.addEventListener("click", () =>{
    pTime.innerText = Date();
});


// turn On the Bulb 

let btnON = document.getElementById("btnON");
let btnOFF = document.getElementById("btnOFF");
let bulb = document.getElementById("bulb");


btnON.addEventListener("click", ()=>{
    bulb.src="./pic_bulbon.jpg";
} );

btnOFF.addEventListener("click", ()=>{
    bulb.src="./pic_bulboff.jpg";
})

// const fruits = ["apple","mango","pineApple","cherry","banana"];

// for(let i = 0 ; i <= fruits.length; i++){
// if(fruits[i]  === "pineApple"){
// console.log("Index of given name is : " + i);
// }};

// let Num = Number(prompt("Enter a number to check if it exists in array or not: "));
// let found = false;

// const arrayNum = [1,2,3,4,555,666,777,888,999,101010];

// for(let index in arrayNum){
//     if(arrayNum[index]==Num){
//         found =true;
//     }
// };
// console.log(found);
 
