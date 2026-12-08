const gameboard = document.querySlector("#gameborad")
const infodisplay = document.querySelector("#info)
const starCells = [ "", "", "","", "", "","", "", "",]

infoDisplay.textContent = "Circle goes first"

function creatBoard() {
    starCells.forEach((cell, index) => {
        const cellElement = document.creatElement("div")
        cellElement.classlist.add("square")
        const circleElement = document.createElement("div")
        circleElement.classlist.add("cirlce")
        cellElement.append(circleElement)
        gameBoard.append(cellElement)
    })
}    
createBoard()                      
