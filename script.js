let container = document.querySelector(".container")

function paint(grivs) {
    let isDragging = false;
    let isRgb = false;
    let rgb = document.querySelector("#rgb")
    rgb.addEventListener('click', () => {
        isRgb = true
    })
    grivs.forEach(griv => {
        griv.addEventListener('mousedown', () => {
            isDragging = true
        })
        griv.addEventListener('mouseup', () => {
            isDragging = false
        })
        griv.addEventListener('mouseover', () => {
            if (isDragging) {
                griv.style.cssText += "background-color:black;"
            }
            if (isRgb && isDragging) {
                griv.style.cssText += `background-color:rgb(${getRandomNumber()},
                                                            ${getRandomNumber()},
                                                            ${getRandomNumber()});`
            }
        })
    });
}

function clearscreen() {
    while (container.firstChild) {
        container.firstChild.remove()
    }
}

function gridSizeAllocator() {
    let gridValue = document.querySelector("#gridvalue")
    let gridSize = Number(document.querySelector("#gridsizevalue").value)
    let clearScreen = document.querySelector('#clearScreen')
    if (gridSize == 0) {
        gridSize = 16
        canvas(gridSize)
    }
    clearScreen.addEventListener('click', () => {
        clearscreen()
        canvas(gridSize)
    })
    gridValue.addEventListener('click', (e) => {
        clearscreen()
        gridSize = Number(document.querySelector("#gridsizevalue").value)
        canvas(gridSize)
            //e.preventDefault()
    })
}

function canvas(length) {
    for (let index = 1; index <= length; index++) {
        for (let secondLoop = 1; secondLoop <= length; secondLoop++) {
            let diva = document.createElement("div")
            diva.style.cssText = `width: calc(100%/${length}); height: calc(100%/${length}); border: 1px solid black;`
            container.appendChild(diva)
        }
    }
    let drawingBlock = Array.from(container.getElementsByTagName("div"));
    paint(drawingBlock)
}

function getRandomNumber() {
    const min = 0;
    const max = 255;
    // The formula for an inclusive range is Math.floor(Math.random() * (max - min + 1)) + min
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

gridSizeAllocator()