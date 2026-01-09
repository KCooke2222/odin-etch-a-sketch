function changeColor(e) {
    const cell = e.target;

    const currentColor = cell.style.backgroundColor;
    cell.style.backgroundColor = "black";
}


function generateGrid(size) {
    grid.length = 0;
    gridContainer.replaceChildren();

    for (let i = 0; i < size; i++) {
    let row = [];
    for (let j = 0; j < size; j++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        gridContainer.appendChild(cell);
        cell.addEventListener("mouseenter", changeColor);
        cell.style.flexBasis = `${100 / size}%`;
        row.push(cell);
    }
    grid.push(row);
}
}


// intial grid
const grid = [];
const gridContainer = document.createElement("div");
gridContainer.id = "grid-container"
generateGrid(16);
document.body.appendChild(gridContainer);

// change grid size button
const changeGridBtn = document.createElement("button");
changeGridBtn.innerText = "select grid size";

changeGridBtn.addEventListener("mousedown", () => {
    gridSize = Number(prompt("Enter new grid size"));

    if (gridSize > 100) {
        gridSize = 100;
    }
    else if (!Number.isInteger(gridSize) || gridSize < 1) {
        gridSize = 16;
    }

    generateGrid(gridSize);
})

document.body.appendChild(changeGridBtn);