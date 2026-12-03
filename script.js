let container = document.querySelector('.container')

function createGrid(x) {
    let size = x * x
    let width = 960
    for (let i = 0; i < size; i++) {
        let div = document.createElement('div')
        div.classList.add('grid')
        div.style.height = Math.round(width / x) + "px"
        div.style.width = Math.round(width / x) + "px"
        div.addEventListener('mouseenter', () =>
            
            div.style.backgroundColor = 'red')
        container.appendChild(div)
    }
}
let btnDiv = document.createElement('div')
let resetBtn = document.createElement('button')
resetBtn.textContent = 'Reset'
btnDiv.appendChild(resetBtn)
document.body.insertBefore(btnDiv, container)

function newGrid() {
    let squares = prompt("how many squares per side for the new grid ? (max 100)")
        while(squares > 100 || squares < 1 ){
            squares = prompt ("Max is 100")
        }
        let reset = document.querySelectorAll('.grid')
        reset.forEach(element => {
            element.remove()
            
        });
        createGrid(squares)

}

resetBtn.addEventListener('click',newGrid)

createGrid(16)