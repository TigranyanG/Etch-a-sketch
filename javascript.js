const container = document.querySelector("#container");

function getRandomHexColor(){
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    const paddedColor = randomColor.padStart(6, '0'); 
    const finalColor = "#" + paddedColor;
    return finalColor;
}

function getGridSize(currentSize){
    while(true){
        const input = prompt("Please enter the grid size(1-100):", currentSize);

        // handles "cancel"
        if(input === null){
            alert("Grid creation canceled.");
            return currentSize;
        }

        const gridSize = Number(input);

        if(!isNaN(gridSize) && gridSize >= 1 && gridSize <= 100){
            return gridSize;
        }
        alert("Please enter a valid number between 1 and 100.");
    }
}

// Set up the grid of 16x16 by default

let currentGridSize = 16;

function createGrid(gridSize){
    container.textContent = "";
    for(let i = 1; i <= gridSize; i++){
        const verticalContainer = document.createElement("div");
        verticalContainer.classList.add("container", "vertical", i);
        container.appendChild(verticalContainer);
        for(let k = 1; k <= gridSize; k++){
            const box = document.createElement("div");
            box.classList.add("box", i, k);
            verticalContainer.appendChild(box);
        }
    }
}

// Track mouse state

let isMouseDown = false;

container.addEventListener("mousedown", () => isMouseDown = true);

document.addEventListener("mouseup", () => isMouseDown = false);



// Change color of boxes when hovering

function startHovering(){
    const boxes = document.querySelectorAll(".box");

    boxes.forEach((box) => {
        box.addEventListener("mouseenter", () => {
            if (!box.dataset.painted) {
                box.style.backgroundColor = getRandomHexColor();
                box.style.opacity = "1";
                box.dataset.painted = "1";
            }
            const current = parseFloat(box.style.opacity || "1");
            const next = Math.max(0, +(current - 0.1).toFixed(2)); // keep it tidy
            box.style.opacity = String(next);
        });
    });
}

// Implement paint box function

function paint(box) {
    if (!box.dataset.painted) {
        box.style.backgroundColor = getRandomHexColor();
        box.style.opacity = "1";
        box.dataset.painted = "1";
    }

    const current = parseFloat(box.style.opacity || "1");
    const next = Math.max(0, +(current - 0.1).toFixed(2));
    box.style.opacity = String(next);
}



// Implement a button to allow custom size of the grid

const btnGrid = document.querySelector("#btnGrid");
btnGrid.addEventListener("click", ()=>{
    currentGridSize = getGridSize(currentGridSize);
    createGrid(currentGridSize);
    startHovering();
});

// Start the webpage

createGrid(currentGridSize);
startHovering();