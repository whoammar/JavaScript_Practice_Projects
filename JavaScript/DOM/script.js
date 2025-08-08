let divs = document.querySelectorAll(".box");
for(i=0; i < divs.length ; i++){
    divs[i].innerHTML = `This is div ${i}`
}
document.getElementById("demo").innerText = "Muhammad Ammar";

const person = {
    Pname:"Ammar",
    Pid: 321,
    Age: 21,
    Profesion: "Developer",
};
document.getElementById("demoo").innerText = person;


// const book = {
//   title: "Atomic Habbits",
//   year: "2018",
//   auther: "James Clear",
//   summary(){
//     console.log(`${this.title} is one of the best Business Book By ${this.auther} written in ${year}.`);
//   }
// };

function book(title,year,auther){
  this.title = title,
  this.year =  year,
  this.auther = auther,
  this.summary = function(){
    console.log(`${this.title} is one of the best Business Book By ${this.auther} written in ${this.year}.`);
  }
};

let book1 = new book ("Why Nations Fail",2012,"Acemoglu and Robinson");
book1.summary();
















// document.body.childNodes[1].innerText = "abcc"

// let heading = document.getElementById("heading");
// console.dir(heading.tagName);

// let classHeading = document.getElementsByClassName("button");
// console.dir(classHeading);

// let tagP = document.getElementsByName("p");
// console.dir(tagP);

// let ellement = document.querySelector("p");
// console.dir(ellement);

// let ellement1 = document.querySelectorAll("p");
// console.dir(ellement1);
// console.dir(document.body.firstChild);
// console.dir(document.querySelector("div"));

// let div = document.querySelector("div");
// console.dir(div.lastChild.textContent);
// let headinng = document.querySelector("h1");
// console.dir(headinng.innerText);

