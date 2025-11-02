let addBox = document.getElementById("addBox");

let grid = document.getElementById("grid");

let box = document.getElementById("box");

let removeBox = document.getElementById("removeBox");


addBox.addEventListener("click", () => {
  let boxcreation = document.createElement("div");
  boxcreation.classList.add("box");

  boxcreation.addEventListener("click", () => {
    boxcreation.classList.toggle("active")
  })

  grid.append(boxcreation);
});

removeBox.addEventListener("click", () => {
  let lastChild = grid.querySelector(".box:last-child");

  if (lastChild) {
    lastChild.remove();
  }
});


