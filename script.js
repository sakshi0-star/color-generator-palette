const genBtn = document.getElementById("generate-btn");
const paletteContainer = document.getElementById("palette-container");

genBtn.addEventListener("click", generatePalette);

function generatePalette() {
    const colors = []; 
    for (let i = 0; i < 5; i++) {
        colors.push(generateRandomColor());
    }
    updatePaletteDisplay(colors);
}

function generateRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {  // Fixed: added 'let' before i
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function updatePaletteDisplay(colors) {
    const colorBoxes = document.querySelectorAll(".color-box");
    colorBoxes.forEach((box, index) => {
        const color = colors[index];
        const colorDiv = box.querySelector(".color");
        const hexCode = box.querySelector(".color-code");
        colorDiv.style.backgroundColor = color;
        hexCode.textContent = color;
    });
}

generatePalette();