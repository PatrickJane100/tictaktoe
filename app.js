const gameboard = document.querySlector("#gameborad")
const infodisplay = document.querySelector("#info)
const starCells = [ "", "", "","", "", "","", "", "",]

infoDisplay.textContent = "Circle goes first"

function creatBoard() {
    starCells.forEach((cell, index) => {
        const cellElement = document.creatElement("div")
        cellElement.classlist.add("square")
        gameBoard.append(cellElement)
    })
}    
createBoard()                      
