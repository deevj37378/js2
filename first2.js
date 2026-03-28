let button = document.getElementById("MyId");
console.dir(button);

let headings = document.getElementsByClassName("heading");
console.dir(headings);
console.log(headings);

let paras = document.getElementsByTagName("p");
console.dir(paras); 
console.log(paras);

let element = document.querySelector("p");
console.dir(element);
console.log(element);

// let div = document.querySelector("div");
// console.dir(div);

let h2 = document.querySelector("h2");
console.dir(h2.innerText);
h2.innerText = h2.innerText + " and I am 17 years old";

let divs = document.querySelectorAll(".box");
console.log(divs[0]);
console.log(divs[1]);
console.log(divs[2]);

let idx = 1;
for(let div of divs){
div.innerText = `This is div number ${idx}`;
idx++; 
}

let newBtn = document.createElement("button");
newBtn.innerText = "Click me";
newBtn.style.color = "white";
newBtn.style.backgroundColor = "red";
document.querySelector("body").prepend(newBtn);

