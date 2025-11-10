const container = document.querySelector("#container");

function getRandomHexColor(){
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    const paddedColor = randomColor.padStart(6, '0'); 
    const finalColor = "#" + paddedColor;
    return finalColor;

}

for(let i = 1; i <= 16; i++){
    const verticalContainer = document.createElement("div");
    verticalContainer.classList.add("container", "vertical", i);
    container.appendChild(verticalContainer);
    for(let k = 1; k <= 16; k++){
        const box = document.createElement("div");
        box.classList.add("box", i, k);
        verticalContainer.appendChild(box);
    }
}

let boxes = document.querySelectorAll(".box");

boxes.forEach((box)=>{
    box.addEventListener("mouseenter", ()=>{
        box.style.backgroundColor = getRandomHexColor();
    })
});


