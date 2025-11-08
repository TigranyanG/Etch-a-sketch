const container = document.querySelector("#container");

for(let i = 1; i <= 16; i++){
    let horizontal = document.createElement("div");
    horizontal.classList.add(i, "box");
    container.appendChild(horizontal);
    for(let k = 1; k <= 16; k++){
        let vertical = document.createElement("div");
        vertical.classList.add(k, "box");
        horizontal.appendChild(vertical);
    }
}





// 16 x 16 Grid