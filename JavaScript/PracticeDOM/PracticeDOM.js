let Button = document.createElement("button");
Button.style.backgroundColor = "blue";
Button.innerText = "Click Me";
Button.style.color= "white";

let body = document.querySelector("body");
body.prepend(Button);

let p = document.querySelector("p");
p.classList.add("largeFont");  // ✅ Adds class without removing 'redText'
