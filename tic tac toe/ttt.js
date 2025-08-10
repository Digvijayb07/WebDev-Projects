let boxes = document.querySelectorAll(".box")
let reset = document.querySelector("#reset")
let newbtn = document.querySelector(".newbtn")
let msgcont = document.querySelector(".wincont")
let msg = document.querySelector(".msg")



let turn0 = true
let click = 0
const winptn = [
    [0, 1, 2], [0, 3, 6], [0, 4, 8], [1, 4, 7], [2, 5, 8], [2, 4, 6], [3, 4, 5], [6, 7, 8]
]
boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (turn0) {
            box.style.color = "blue"
            box.innerText = "O"
            turn0 = false
            click++            //for draw() purpose
            console.log(click); //for draw()
        }
        else {
            box.style.color = "red"
            box.innerText = "X"
            turn0 = true
            click++
            console.log(click);
        }
        box.disabled = true;

        checkwin();
        if (click == 9) {
            draw()
        }
    })
})

const resetbtn = () => {
    turn0 = true
    enablegame()
    msgcont.classList.add("hide")
    click = 0
}

const disablegame = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}
const enablegame = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}
const draw = () => {
    msg.innerText = "Game Draw"
    msgcont.classList.remove("hide")
}
const showwin = (winner) => {
    msg.innerText = `Congratulations,Winner is ${winner}`
    msgcont.classList.remove("hide")
    console.log("won");
    disablegame()
}

const checkwin = () => {
    for (let pattern of winptn) {
        // console.log(pattern[0],pattern[1],pattern[2]);
        // console.log(
        //     boxes[pattern[0]].innerText,
        //     boxes[pattern[1]].innerText,
        //     boxes[pattern[2]].innerText);

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;
        if (pos1 != "" && pos3 != "" && pos2 != "") {
            if (pos1 == pos2 && pos2 == pos3) {
                showwin(pos1)
            }
        }
    }

}

reset.addEventListener("click", resetbtn);
newbtn.addEventListener("click", resetbtn);

