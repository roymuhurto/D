let btn = document.querySelector("#generateColorBtn");

btn.addEventListener("click", function () {
  let h4 = document.querySelector("h4");
  let randomColor = getRandomColor();
  h4.innerText = randomColor;

  let div = document.querySelector("div");
  div.style.backgroundColor = randomColor;

  console.log("color updated");
});

function getRandomColor() {
  let red = Math.floor(Math.random() * 255);
  let green = Math.floor(Math.random() * 255);
  let blue = Math.floor(Math.random() * 255);
  let color = `rgb(${red}, ${green}, ${blue})`;
  return color;
}

let a = document.querySelector("#endMessage");

a.addEventListener("click", function () {
  alert("THIS IS ONLY THE BEGINNING");
});

let box = document.querySelector(".box");
box.addEventListener("mouseenter", function () {
  console.log("(:");
});

function changeColor() {
  alert(`you found the ${this.innerText} button  `);
  this.style.backgroundColor = "red";
}

let btn2 = document.querySelector("#clickMeBtn");

btn.addEventListener("click", changeColor);

btn2.addEventListener("click", changeColor);
