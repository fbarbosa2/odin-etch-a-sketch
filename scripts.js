const container = document.querySelector("#container");
const button = document.querySelector("#gridButton");
let defaultSize = 16;

createGrid(defaultSize);

button.addEventListener("click", () => {
    let value = parseInt(prompt("Please enter the grid size [1-100]", defaultSize));
    const regex = /^(100|[1-9][0-9]?|\d)$/
    if(regex.test(value)){
        createGrid(value);
    } else {
    }
    
})

function createGrid(size) {
  container.innerHTML = "";

  container.style.display = "flex";
  container.style.flexWrap = "wrap";
  container.style.width = "960px";
  container.style.height = "960px";

  const cellSize = 100 / size;

  for (let i = 0; i < size * size; i++) {
    const cell = document.createElement("div");

    cell.style.flex = `0 0 ${cellSize}%`;
    cell.style.aspectRatio = "1";
    cell.style.border = "1px solid black";
    cell.style.boxSizing = "border-box";

    cell.addEventListener("mouseover", () => {
      cell.style.backgroundColor = "black";
    });

    container.appendChild(cell);
  }
}
