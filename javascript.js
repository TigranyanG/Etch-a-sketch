const container = document.querySelector("#container");

function getRandomHexColor(){
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    const paddedColor = randomColor.padStart(6, '0'); 
    const finalColor = "#" + paddedColor;
    return finalColor;

}

function getGridSize(){
    while(true){
        let gridSize = Number(prompt("Please enter the grid size(1-100):", 16));

        // handles "cancel"
        if(gridSize === null){
            alert("Grid creation canceled.");
            return null;
        }

        if(!isNaN(gridSize) && gridSize >= 1 && gridSize <= 100){
            return gridSize;
        }
        alert("Please enter a valid number between 1 and 100.");
    }
}

// Set up the grid of 16x16 by default

let defGridSize = 16;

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


// Change color of boxes when hovering

function startHovering(){
    let boxes = document.querySelectorAll(".box");

    boxes.forEach((box)=>{
        box.addEventListener("mouseenter", ()=>{
            box.style.backgroundColor = getRandomHexColor();
        })
    });
}

// Implement a button to allow custom size of the grid

const btnGrid = document.querySelector("#btnGrid");
btnGrid.addEventListener("click", ()=>{
    let newGrid = getGridSize();
    createGrid(newGrid);
    startHovering();
});

// Start the webpage

createGrid(defGridSize);
startHovering();