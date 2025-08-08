// code to get attribute 

// let jsHeadingMainPage = document.querySelector("h1");
// console.log(jsHeadingMainPage.getAttribute("class"));

// Code to set attribute 

// let jsHeadingMainPage = document.querySelector("h1");
// jsHeadingMainPage.setAttribute("class", "newMainHeadingSet");

//  jsHeadingMainPage = document.querySelector("h1");
// console.log(jsHeadingMainPage.getAttribute("class"));
// let div = document.querySelector("div");

// div.style.backgroundColor = "purple";
// div.style.visibility = "Hidden";
// div.style.fontSize = "26px";



//Create new Button in Html 
// let newBTN = document.createElement("button");
//     newBTN.innerText = "SignUp";


//     //to add button at the end of the div
//     let div = document.querySelector("div");
//       div.append(newBTN);

//        //to add button in the start of the div
//        div.prepend(newBTN);

//        // to add button before some elements
//        div.before(newBTN);

//        //to add button after 
//        div.after(newBTN);



//Create a New HTml H1 heading and add it to the top of the body 

let headingOne = document.createElement("h1");
headingOne.innerText = "This is the Heading";

let bodyMain = document.querySelector("body");
bodyMain.prepend(headingOne);